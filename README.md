# dnotifier-tutorials

Public repo for tutorials of how to build agentic applications using dnotifier.

## Requirements

- [Node.js](https://nodejs.org/) 18 or later

## Install

```bash
npm install
```

## Start

```bash
npm start
```

The server listens on `http://localhost:3000` (or the port set in `PORT`).

## API

| Method | Path         | Response                                              |
| ------ | ------------ | ----------------------------------------------------- |
| `GET`  | `/api/hello` | `{ "message": "Hello from dnotifier-tutorials" }`     |

Example:

```bash
curl http://localhost:3000/api/hello
```
