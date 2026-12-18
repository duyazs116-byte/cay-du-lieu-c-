CXX = g++
CXXFLAGS = -std=c++17 -O2 -Wall -Wextra
TARGET = dtree

all:
	@echo "Chua co file nguon C++ - bo sung SRCS khi chot code."

clean:
	rm -f $(TARGET) $(TARGET).exe *.o
