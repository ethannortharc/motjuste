package main

import (
	"log"
	"net/http"
	"time"
)

type Clip struct{ ID string }

// The queue between the crowd's uploads and the converter.
var queue = make(chan Clip, 500)

func upload(w http.ResponseWriter, r *http.Request) {
	select {
	case queue <- Clip{ID: r.PathValue("id")}: // enqueue and return, no waiting for conversion
		w.WriteHeader(http.StatusAccepted)
	default:
		http.Error(w, "queue full, try again soon", http.StatusServiceUnavailable)
	}
}

func runConverter() {
	// Four clips a minute, however many are waiting.
	for range time.Tick(time.Minute / 4) {
		convert(<-queue)
	}
}

func convert(c Clip) {
	log.Printf("converted clip %s, %d still waiting", c.ID, len(queue))
}

func main() {
	go runConverter()
	http.HandleFunc("POST /clips/{id}", upload)
	log.Fatal(http.ListenAndServe(":8080", nil))
}
