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
	rm -f beal beal-big beal-screen beal-metal test-screen-contract

# Opt-in header-only Boost.Multiprecision backend. CPPFLAGS may point to Homebrew Boost.
.PHONY: big test-big
big: beal-big
beal-big: src/beal_big.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
test-big: beal beal-big
	python3 tests/test_big.py

.PHONY: screen metal test-screen test-metal
screen: beal-screen
beal-screen: src/beal_big.cpp src/screen.hpp src/screen_search.hpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -DBEAL_SCREEN $< -o $@
test-screen-contract: tests/test_screen_contract.cpp src/screen.hpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
test-screen: beal-big beal-screen test-screen-contract
	./test-screen-contract
	python3 tests/test_screen.py
# macOS only; Objective-C++ ARC and runtime-compiled MSL. No external shader path.
METAL_CXX ?= xcrun clang++
metal: beal-metal
beal-metal: src/beal_big.cpp src/screen.hpp src/screen_search.hpp src/screen_metal.mm
	$(METAL_CXX) $(CPPFLAGS) $(CXXFLAGS) -DBEAL_SCREEN -DBEAL_METAL -fobjc-arc src/beal_big.cpp src/screen_metal.mm -framework Metal -framework Foundation -o $@
test-metal: beal-big beal-metal
	python3 tests/test_screen.py --metal

.PHONY: test-infinite
test-infinite: beal-big beal-screen
	python3 tests/test_infinite_search.py
