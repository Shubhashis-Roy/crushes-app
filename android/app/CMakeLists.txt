# Minimal CMake for React Native 0.82+
cmake_minimum_required(VERSION 3.13)
project(crushesapp)

set(CMAKE_VERBOSE_MAKEFILE on)
set(REACTNATIVE_MERGED_SO true)

# No autolinking, no native modules. RN 0.82 uses Fabric/Turbo only.
