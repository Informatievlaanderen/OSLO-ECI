-include .env

VERSION := $(shell cat VERSION)
PUBLISHEDIMAGE := $(shell cat PUBLISHED)

build-base:
	docker build -f Dockerfile.base --build-arg "NPM_TOKEN=${NPM_TOKEN}" --build-arg -t informatievlaanderen/oslo-conformiteit-base:${VERSION} .

build-base-linux:
	docker build -f Dockerfile.base --build-arg "NPM_TOKEN=${NPM_TOKEN}" --platform=linux/amd64 -t informatievlaanderen/oslo-conformiteit-base:${VERSION} .

# first build-base should have been run
build:
	docker build -f Dockerfile.build --build-arg "VERSION=${VERSION}" -t informatievlaanderen/oslo-conformiteit:${VERSION} .

# first build-base-linux should have been run
build-linux:
	docker build -f Dockerfile.build --platform=linux/amd64 --build-arg "VERSION=${VERSION}" -t informatievlaanderen/oslo-conformiteit:${VERSION} .

exec:
	docker run -it --rm --name oslo-conformiteit -p 3000:3000 informatievlaanderen/oslo-conformiteit:${VERSION} sh

run:
	docker run -d --rm --name oslo-conformiteit -p 3000:3000 informatievlaanderen/oslo-conformiteit:${VERSION}

stop:
	docker stop codoslo-conformiteit

publish:
	docker tag informatievlaanderen/oslo-conformiteit:${VERSION} ${PUBLISHEDIMAGE}:${VERSION}
	docker push ${PUBLISHEDIMAGE}:${VERSION}

