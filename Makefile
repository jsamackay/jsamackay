DC_DEV = docker compose -f docker-compose.yml -f docker-compose.dev.yml
DC_PROD = docker compose

dev:
	$(DC_DEV) up -d

prod:
	$(DC_PROD) up -d --build

down:
	$(DC_DEV) down

logs:
	$(DC_DEV) logs -f

.PHONY: dev prod down logs
