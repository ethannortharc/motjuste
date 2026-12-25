package main

import (
	"fmt"
	"sync"
	"time"
)

type Orange struct{ Tree, N int }

func tree(id int, chute chan<- Orange) {
	for n := 1; n <= 6; n++ {
		chute <- Orange{id, n} // put: waits only while the chute is full
	}
}

func press(id int, chute <-chan Orange) {
	for o := range chute { // take: waits only while the chute is empty
		time.Sleep(6 * time.Second)
		fmt.Printf("press %d juiced orange %d from tree %d\n", id, o.N, o.Tree)
	}
}

func main() {
	chute := make(chan Orange, 6) // the shared, synchronized buffer: room for six
	var trees, presses sync.WaitGroup

	for id := 1; id <= 2; id++ {
		trees.Go(func() { tree(id, chute) })
		presses.Go(func() { press(id, chute) })
	}

	trees.Wait()
	close(chute) // no more fruit: presses empty the chute, then stop
	presses.Wait()
}
