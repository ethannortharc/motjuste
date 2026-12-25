package cliff

import (
	"context"
	"fmt"

	"golang.org/x/sync/errgroup"
)

type Ledge interface {
	Count(ctx context.Context) (int, error)
}

func CountPuffins(ctx context.Context, ledges []Ledge) (int, error) {
	counts := make([]int, len(ledges))
	g, ctx := errgroup.WithContext(ctx)

	for i, ledge := range ledges {
		g.Go(func() error { // fan-out: every ledge gets its own goroutine
			n, err := ledge.Count(ctx)
			if err != nil {
				n, err = ledge.Count(ctx) // a failed ledge runs once more, alone
			}
			if err != nil {
				return fmt.Errorf("ledge %d: %w", i+1, err)
			}
			counts[i] = n
			return nil
		})
	}

	if err := g.Wait(); err != nil { // wait for all; the first error cancels the rest
		return 0, err
	}
	total := 0
	for _, n := range counts { // fan-in: five counts become one total
		total += n
	}
	return total, nil
}
