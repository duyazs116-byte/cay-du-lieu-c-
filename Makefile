CXX = g++
CXXFLAGS = -std=c++17 -O2 -Wall -Wextra

dtree: src/*.cpp src/*.h
	$(CXX) $(CXXFLAGS) src/*.cpp -o dtree

clean:
	rm -f dtree dtree.exe
