FROM ghcr.io/cirruslabs/flutter:stable

ARG NODE_MAJOR=20

ENV DEBIAN_FRONTEND=noninteractive
ENV PATH="/root/.pub-cache/bin:${PATH}"

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl git sudo xz-utils \
    && curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && npm install -g firebase-tools \
    && dart pub global activate melos \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspaces/lockard-llc
