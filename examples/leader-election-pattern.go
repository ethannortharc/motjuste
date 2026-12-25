package polder

import (
	"context"
	"errors"

	clientv3 "go.etcd.io/etcd/client/v3"
	"go.etcd.io/etcd/client/v3/concurrency"
)

// Every pump house runs this same function; call it again when it returns.
func StandWatch(ctx context.Context, cli *clientv3.Client, house string, orders <-chan clientv3.Op) error {
	// The lease: if this house falls silent for 10 s, its claim disappears.
	session, err := concurrency.NewSession(cli, concurrency.WithTTL(10))
	if err != nil {
		return err
	}
	defer session.Close()

	// Blocks while another house leads; returns once this one is elected.
	election := concurrency.NewElection(session, "/lower-polder/leader")
	if err := election.Campaign(ctx, house); err != nil {
		return err
	}
	stillLeader := clientv3.Compare(clientv3.CreateRevision(election.Key()), "=", election.Rev())

	for {
		select {
		case <-ctx.Done():
			return ctx.Err()
		case <-session.Done(): // Lease lost: step down and follow.
			return errors.New(house + " lost the lead")
		case order := <-orders:
			// An order counts only if this house still leads, so never two.
			resp, err := cli.Txn(ctx).If(stillLeader).Then(order).Commit()
			if err != nil {
				return err
			}
			if !resp.Succeeded {
				return errors.New(house + " was replaced")
			}
		}
	}
}
