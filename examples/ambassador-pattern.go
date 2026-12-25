package main

import (
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
	"time"
)

type retrying struct{ next http.RoundTripper }

// The network chores live here, not in the lock gate app.
func (r retrying) RoundTrip(req *http.Request) (*http.Response, error) {
	for try := 1; ; try++ {
		start := time.Now()
		res, err := r.next.RoundTrip(req)
		ok := err == nil && res.StatusCode < 500
		log.Printf("try %d %s ok=%t in %s", try, req.URL.Path, ok, time.Since(start))
		if ok || try == 3 || req.Method != http.MethodGet {
			return res, err
		}
		if err == nil {
			res.Body.Close()
		}
		time.Sleep(time.Duration(try) * time.Second)
	}
}

func main() {
	gauge := &url.URL{Scheme: "http", Host: "gauge.upstream.example"}
	helper := &httputil.ReverseProxy{
		Rewrite:   func(p *httputil.ProxyRequest) { p.SetURL(gauge) },
		Transport: retrying{&http.Transport{ResponseHeaderTimeout: 2 * time.Second}},
	}
	// Same machine as the app: it asks localhost:9000 once and gets one answer.
	log.Fatal(http.ListenAndServe("127.0.0.1:9000", helper))
}
