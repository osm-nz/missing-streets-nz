# Missing Streets (New Zealand)

[![Test](https://github.com/osm-nz/missing-streets-nz/actions/workflows/ci.yml/badge.svg)](https://github.com/osm-nz/missing-streets-nz/actions/workflows/ci.yml)
[![Sync](https://github.com/osm-nz/missing-streets-nz/actions/workflows/sync.yml/badge.svg)](https://github.com/osm-nz/missing-streets-nz/actions/workflows/sync.yml)
[![Request Export](https://github.com/osm-nz/missing-streets-nz/actions/workflows/request-export.yml/badge.svg)](https://github.com/osm-nz/missing-streets-nz/actions/workflows/request-export.yml)
[![keepalive](https://github.com/osm-nz/missing-streets-nz/actions/workflows/keepalive.yml/badge.svg)](https://github.com/osm-nz/missing-streets-nz/actions/workflows/keepalive.yml)

Finds streets which exist in the [LINZ roads dataset](https://data.linz.govt.nz/layer/123110), but are missing in OpenStreetMap.

See [the wiki page](https://osm.wiki/New_Zealand/Missing_Streets) for information about this project,
or [click here](https://osm-nz.github.io/osm-conflation-engine/#/project/::noref::NZ) to open the tool.

This repository only contains the configuration for New Zealand.
The conflation and the website are handled by [osm-conflation-engine](https://github.com/osm-nz/osm-conflation-engine).

The script runs automatically once a week (on Wednesday morning NZ time).

<details>
<summary>Documentation for software developers (click to expand)</summary>

```sh
# first install nodejs, then run:
npm install

# Generate an API key from https://data.linz.govt.nz/my/api
# with "Full access to Exports Access". Then copy .env.example
# to .env, and paste the key there.

npm run request-export # this will request an export of the dataset from LINZ

# now wait up to 1 hour for the export to be generated.
# Login to https://data.linz.govt.nz to check progress

npm run download-linz
npm run preprocess
npm run conflate
# generates the final files in ./out

# finally, the results are uploaded to GitHub Pages. This is done by the GitHub CI
```

</details>
