C++ app that server static frontend files and also acts as backend api to store the results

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


