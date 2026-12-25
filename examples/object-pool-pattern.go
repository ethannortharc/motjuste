package main

import "sync"

type Ball struct{ ID, Throws int }

type Rack struct{ free chan *Ball }

func NewRack(size int) *Rack {
	r := &Rack{free: make(chan *Ball, size)}
	for id := 1; id <= size; id++ {
		r.free <- &Ball{ID: id} // the only place a ball is ever made
	}
	return r
}

// Borrow hands out a ready ball, or waits while all of them are out.
func (r *Rack) Borrow() *Ball { return <-r.free }

// Return puts the same ball back for the next player.
func (r *Rack) Return(b *Ball) { r.free <- b }

func main() {
	rack := NewRack(5)
	var lanes sync.WaitGroup
	for _, player := range []string{"Ines", "Ivo"} {
		lanes.Add(1)
		go func() {
			defer lanes.Done()
			for range 156 {
				ball := rack.Borrow()
				ball.Throws++
				println(player, "rolls ball", ball.ID)
				rack.Return(ball) // 312 throws, still 5 balls
			}
		}()
	}
	lanes.Wait()
}
