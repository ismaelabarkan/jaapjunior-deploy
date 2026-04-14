FROM oven/bun:1.2.22-alpine
WORKDIR /app
RUN apk add --no-cache curl wget python3 make g++
RUN wget -q https://github.com/qdrant/qdrant/releases/download/v1.17.1/qdrant-x86_64-unknown-linux-musl.tar.gz \
    && tar -xzf qdrant-x86_64-unknown-linux-musl.tar.gz \
    && mv qdrant /usr/local/bin/qdrant \
    && rm qdrant-x86_64-unknown-linux-musl.tar.gz
COPY package.json bun.lock ./
RUN bun install --no-optional || bun install
COPY dist ./dist
COPY jw ./jw
COPY wmo ./wmo
COPY cs-wmo ./cs-wmo
RUN mkdir -p /app/data /qdrant/storage
ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000
COPY start.sh /start.sh
RUN sed -i "s/\r//" /start.sh
RUN chmod +x /start.sh
CMD ["/start.sh"]
