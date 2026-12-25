package booking

import (
	"net/http"
	"sync/atomic"
)

var busy atomic.Int64 // the service's own load: workers in use, 12 at most

func admit(limit int64) bool {
	for {
		n := busy.Load()
		if n >= limit {
			return false
		}
		if busy.CompareAndSwap(n, n+1) {
			return true
		}
	}
}

func shedAt(limit int64, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !admit(limit) { // decided before the body is read or a connection is taken
			w.Header().Set("Retry-After", "5")
			http.Error(w, "busy, try later", http.StatusServiceUnavailable)
			return // no queue: the caller has its 503 at once
		}
		defer busy.Add(-1)
		next.ServeHTTP(w, r)
	})
}

func Routes(pay, findSailing, hotelTips http.Handler) http.Handler {
	mux := http.NewServeMux()
	mux.Handle("POST /payments", shedAt(12, pay)) // critical: may use every worker
	mux.Handle("GET /sailings", shedAt(9, findSailing))
	mux.Handle("GET /hotel-tips", shedAt(6, hotelTips)) // least important: dropped first
	return mux
}
