package ferry

import (
	"net/http"
	"sync/atomic"
	"time"
)

type Server struct {
	URL        string // e.g. http://tickets-2:8080
	misses     int
	inRotation atomic.Bool
}

var client = http.Client{Timeout: time.Second}
var next atomic.Uint64

// Watch runs in its own goroutine, one per ticket server.
func (s *Server) Watch() {
	for range time.Tick(5 * time.Second) {
		resp, err := client.Get(s.URL + "/healthz") // probe on a schedule, not on demand
		healthy := err == nil && resp.StatusCode == http.StatusOK
		if err == nil {
			resp.Body.Close()
		}
		if healthy {
			s.misses = 0
			s.inRotation.Store(true) // recovered: passengers may come back
		} else if s.misses++; s.misses >= 3 {
			s.inRotation.Store(false) // third miss in a row: take it out
		}
	}
}

func Pick(servers []*Server) *Server {
	for range servers {
		s := servers[next.Add(1)%uint64(len(servers))]
		if s.inRotation.Load() { // the status decides who gets traffic
			return s
		}
	}
	return nil
}
