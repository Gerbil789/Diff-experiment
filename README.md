One app that acts as http client for the client, and also as backend

http://localhost:8080/

## Build

Run this form the project root
```
mkdir -p bin && cd bin
cmake ../server
make -j$(nproc)
cd ..
```

## Run

```
./bin/server
```

or

```
nohup ./bin/server > server.log 2>&1 &
```

to keep it running


