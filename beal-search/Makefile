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
	rm -f beal beal-big

# Opt-in header-only Boost.Multiprecision backend. CPPFLAGS may point to Homebrew Boost.
.PHONY: big test-big
big: beal-big
beal-big: src/beal_big.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
test-big: beal beal-big
	python3 tests/test_big.py
