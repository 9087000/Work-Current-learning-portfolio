# ---------- 1) build the React front end ----------
FROM node:22-alpine AS web
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
RUN npm run build

# ---------- 2) build the Spring Boot jar (bundles the React build) ----------
FROM maven:3.9-eclipse-temurin-21 AS api
WORKDIR /app
# profile.json is shared with the front end (see backend/pom.xml)
COPY frontend/src/data ./frontend/src/data
COPY backend/pom.xml ./backend/pom.xml
RUN mvn -q -f backend/pom.xml dependency:go-offline
COPY backend/src ./backend/src
COPY --from=web /app/frontend/dist ./backend/src/main/resources/static
RUN mvn -q -f backend/pom.xml -DskipTests package

# ---------- 3) tiny runtime image ----------
FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY --from=api /app/backend/target/portfolio-1.0.0.jar app.jar
USER app
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75 -XX:+UseSerialGC -Xss512k"
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app/app.jar"]
