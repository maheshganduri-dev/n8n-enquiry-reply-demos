#!/bin/sh
# Loads all workflows into the n8n container and publishes them.
export MSYS_NO_PATHCONV=1
for p in gym:GymEnquiryDemo01 property:RentEnquiryDemo1 catering:CaterEnquiryDem1; do
  f=${p%%:*}
  docker cp "workflow/$f.json" "n8n:/tmp/$f.json" && docker exec n8n n8n import:workflow --input="/tmp/$f.json" && docker exec n8n n8n publish:workflow --id="${p#*:}" || exit 1
done
docker restart n8n
