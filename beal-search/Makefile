CXX ?= c++
CXXFLAGS ?= -O3 -std=c++17 -Wall -Wextra
.PHONY: all test clean
all: beal
beal: src/beal.cpp
	$(CXX) $(CXXFLAGS) $< -o $@
test: beal
	python3 tests/test.py
	python3 tests/test_dispatch.py
clean:
	rm -f beal
