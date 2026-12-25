package main

import (
	"log"
	"net"
	"net/http"
	"os"

	consul "github.com/hashicorp/consul/api"
)

func main() {
	ip := os.Getenv("POD_IP")
	http.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.WriteHeader(http.StatusOK)
	})
	listener, err := net.Listen("tcp", ":8080")
	if err != nil {
		log.Fatal(err)
	}
	registry, err := consul.NewClient(consul.DefaultConfig())
	if err != nil {
		log.Fatal(err)
	}
	// On startup, fares announces its own name and address to the registry.
	err = registry.Agent().ServiceRegister(&consul.AgentServiceRegistration{
		ID:      "fares-" + ip,
		Name:    "fares", // the name checkout asks for
		Address: ip,      // 10.0.4.17 today, something else after the next deploy
		Port:    8080,
		Check: &consul.AgentServiceCheck{
			HTTP:                           "http://" + ip + ":8080/health",
			Interval:                       "10s",
			DeregisterCriticalServiceAfter: "1m", // a dead instance drops off the board
		},
	})
	if err != nil {
		log.Fatal(err)
	}
	log.Fatal(http.Serve(listener, nil))
}
