package main

import (
	"fmt"
	"sync"
	"time"
)

type PosterOrder struct {
	ID        int
	PrintTime time.Duration
}

func press(name string, printJobs <-chan PosterOrder) {
	// Each receive hands an order to exactly one press: whichever is free.
	for order := range printJobs {
		time.Sleep(order.PrintTime)
		fmt.Printf("press %s printed order %d\n", name, order.ID)
	}
}

func main() {
	printJobs := make(chan PosterOrder, 12)

	var presses sync.WaitGroup
	for _, name := range []string{"A", "B", "C"} {
		presses.Add(1)
		go func(name string) {
			defer presses.Done()
			press(name, printJobs) // All three presses read the same queue.
		}(name)
	}

	for id := 61; id <= 72; id++ {
		// The shop posts and moves on; it never waits for a print.
		printJobs <- PosterOrder{ID: id, PrintTime: time.Duration(id%3+2) * 100 * time.Millisecond}
	}
	close(printJobs)
	presses.Wait()
}
