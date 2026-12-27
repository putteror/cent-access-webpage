.PHONY: build run dev-frontend dev-backend dev-docker test clean release

build:
	cd frontend && npm run build
	go build -ldflags="-s -w" -o cent-web ./cmd/server

run: build
	./cent-web

test:
	go test -v ./...

dev-frontend:
	cd frontend && npm run dev

dev-backend:
	go run ./cmd/server

dev-docker:
	docker compose -f docker-compose.dev.yml up --build

clean:
	rm -f cent-web centaccess.db centaccess.db-wal centaccess.db-shm
	rm -rf frontend/dist

release:
	bash deploy/release.sh
