#!/bin/bash

# Batch video compressor for UNFOLD portfolio
# Usage: ./compress-videos.sh [input_folder] [output_folder]

set -e

INPUT_DIR="${1:-.}"
OUTPUT_DIR="${2:-./public/videos}"
CRF="${3:-28}"           # Lower = better quality, larger file (18-28 recommended)
PRESET="${4:-fast}"      # ultrafast, superfast, veryfast, faster, fast, medium, slow, slower, veryslow

mkdir -p "$OUTPUT_DIR"

echo "========================================="
echo " Video Compressor for UNFOLD Portfolio"
echo "========================================="
echo " Input folder : $INPUT_DIR"
echo " Output folder: $OUTPUT_DIR"
echo " CRF (quality): $CRF"
echo " Preset       : $PRESET"
echo "========================================="

shopt -s nullcount 2>/dev/null || shopt -s nullglob

found=0
for file in "$INPUT_DIR"/*.mp4 "$INPUT_DIR"/*.mov "$INPUT_DIR"/*.mkv "$INPUT_DIR"/*.avi "$INPUT_DIR"/*.webm; do
    [ -e "$file" ] || continue
    found=1

    filename=$(basename "$file")
    name="${filename%.*}"
    output="$OUTPUT_DIR/$name.mp4"

    echo ""
    echo "Compressing: $filename"

    ffmpeg -i "$file" \
        -vcodec libx264 \
        -crf "$CRF" \
        -preset "$PRESET" \
        -acodec aac \
        -b:a 128k \
        -movflags +faststart \
        -y \
        "$output" 2>&1 | grep -E "frame=|time=|Duration|Stream" | tail -5

    if [ -f "$output" ]; then
        orig_size=$(du -h "$file" | cut -f1)
        new_size=$(du -h "$output" | cut -f1)
        echo "  ✓ Saved: $output ($orig_size → $new_size)"
    else
        echo "  ✗ Failed: $filename"
    fi
done

if [ "$found" -eq 0 ]; then
    echo ""
    echo "No video files found in $INPUT_DIR"
    echo "Supported formats: .mp4 .mov .mkv .avi .webm"
    exit 1
fi

echo ""
echo "========================================="
echo " Done! Compressed videos are in: $OUTPUT_DIR"
echo "========================================="
