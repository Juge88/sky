#!/bin/bash
# build.sh <sketch dir> <out dir>   -- compiles the Sky Pointer exactly like Kevin's PC (ESP32 core 3.3.12, Minimal SPIFFS)
S=$1; O=$2; T=/home/claude/tools; E=$T/esp
$T/arduino-cli --config-file $T/arduino-cli.yaml compile \
 --fqbn "espressif:esp32:esp32:CPUFreq=240,FlashFreq=80,FlashMode=qio,FlashSize=4M,PartitionScheme=min_spiffs,DebugLevel=none,PSRAM=disabled,LoopCore=1,EventsCore=1" \
 --build-property "runtime.tools.esp-x32.path=$E/xtensa-esp-elf" \
 --build-property "runtime.tools.esp32-libs.path=$E/esp32-libs" \
 --build-property "runtime.tools.esptool_py.path=$E/esptool-linux-amd64" \
 --build-property "runtime.tools.ctags.path=/home/claude/tools/ctagsw" --build-property "tools.ctags.path=/home/claude/tools/ctagsw" \
 --build-path $O "$S"
