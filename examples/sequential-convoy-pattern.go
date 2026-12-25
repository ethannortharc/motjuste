package chess

import "sync"

type Move struct {
	Game int
	Ply  int
	SAN  string
}

func PlayAll(queue <-chan Move, play func(Move)) {
	var wg sync.WaitGroup
	boards := make(map[int]chan Move)

	for move := range queue {
		board, seated := boards[move.Game] // the game number is the category key
		if !seated {
			board = make(chan Move, 64)
			boards[move.Game] = board
			wg.Add(1)
			go func() { // one worker per game, so games run in parallel
				defer wg.Done()
				for next := range board {
					play(next) // the next move waits until this one is done
				}
			}()
		}
		board <- move // arrival order is kept within the game
	}

	for _, board := range boards {
		close(board)
	}
	wg.Wait()
}
