package main

import (
	"fmt"
	"time"
)

type Sheet struct{ ID int }

func scan(count int, tray chan<- Sheet) {
	defer close(tray)
	for id := 1; id <= count; id++ {
		time.Sleep(time.Second / 8)
		tray <- Sheet{ID: id} // blocks while all 5 places are taken: the scanner pauses, no sheet is lost
	}
}

func findName(s Sheet) string {
	time.Sleep(time.Second / 2)
	return fmt.Sprintf("sheet %d: named", s.ID)
}

func main() {
	tray := make(chan Sheet, 5) // 5 places, never more

	go scan(40, tray)

	for sheet := range tray { // each sheet taken frees a place, which lets the scanner send one more
		fmt.Println(findName(sheet))
	}
}
