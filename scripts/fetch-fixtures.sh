#!/bin/sh
# Fetches real Scryfall API responses into tests/fixtures/.
# Follows the Scryfall rules: Accept header, descriptive User-Agent, and
# at least 500 ms between requests.
set -eu
cd "$(dirname "$0")/../tests/fixtures"
API="https://api.scryfall.com"
UA="CardDiscoveryDev/0.1"
ACCEPT="application/json;q=0.9,*/*;q=0.8"

get() { # get <file> <path>
  curl -sS -A "$UA" -H "Accept: $ACCEPT" "$API$2" -o "$1"
  echo "saved $1"
  sleep 0.6
}
post() { # post <file> <path> <json>
  curl -sS -A "$UA" -H "Accept: $ACCEPT" -H "Content-Type: application/json" \
    -X POST --data "$3" "$API$2" -o "$1"
  echo "saved $1"
  sleep 0.6
}

get card-normal.json "/cards/named?exact=Llanowar%20Elves"
get card-transform.json "/cards/named?exact=Delver%20of%20Secrets"
get card-mdfc.json "/cards/named?exact=Shatterskull%20Smashing"
get card-split.json "/cards/named?exact=Fire%20//%20Ice"
get card-adventure.json "/cards/named?exact=Bonecrusher%20Giant"
get card-basic-land.json "/cards/named?exact=Forest"
get card-snow-basic.json "/cards/named?exact=Snow-Covered%20Forest"
get search-rebalanced.json "/cards/search?q=is%3Arebalanced&unique=cards&order=name"
get random-404.json "/cards/random?q=asdf"
get search-404.json "/cards/search?q=asdf&unique=cards"
get search-invalid.json "/cards/search?q=mv%3Eabc&unique=cards"
get search-bad-request.json "/cards/search?q=c%3Dq&unique=cards"
get search-warnings.json "/cards/search?q=t%3Aelf%20f%3Astandard%20c%3Dq&unique=cards"
get search-list.json "/cards/search?q=f%3Astandard%20game%3Aarena%20t%3Agoblin%20r%3Arare&unique=cards"
ID=$(node -e 'console.log(require("./card-normal.json").id)')
post collection-not-found.json "/cards/collection" \
  "{\"identifiers\":[{\"id\":\"$ID\"},{\"id\":\"9b1c6c0e-2f43-4c33-9c1e-5f2a0d7b1e11\"}]}"

# Added for the design overhaul: paging, rulings, Brawl, synergy, and counters tests.
get search-page.json "/cards/search?q=t%3Agoblin&unique=cards&order=cmc&dir=desc"
DELVER=$(node -e 'console.log(require("./card-transform.json").id)')
get rulings.json "/cards/$DELVER/rulings"
get card-legendary.json "/cards/named?exact=Krenko%2C%20Mob%20Boss"
get card-planeswalker.json "/cards/named?exact=Teferi%2C%20Hero%20of%20Dominaria"
get card-landfall.json "/cards/named?exact=Lotus%20Cobra"
get card-enchantress.json "/cards/named?exact=Starfield%20Mystic"
get card-flyer.json "/cards/named?exact=Serra%20Angel"
# A paper card's digital-only Arena printing, and a card made only for Arena.
get card-arena-printing.json "/cards/named?exact=Abzan%20Falconer&set=j21"
get card-digital-only.json "/cards/named?exact=Absorb%20Energy&set=ymid"

# Added for the Set filter: the full list of sets.
get sets.json "/sets"
# Added for the Newest Standard set preset: a new card from Star Trek that is
# legal in Standard on Arena. random-404.json is the answer for a set with none.
get random-standard-set.json "/cards/random?q=e%3Atrk%20f%3Astandard%20game%3Aarena%20not%3Areprint"

# Added for the wildcard cost (issue #16): a rare that MTG Arena reprinted as
# an uncommon, then every Arena printing of it and of Llanowar Elves, by the
# query arenaPrintingsQueries() in src/wildcards.js builds.
get card-multi-rarity.json "/cards/named?exact=Goreclaw%2C%20Terror%20of%20Qal%20Sisma"
PRINTS_Q=$(node -e 'const ids = ["./card-multi-rarity.json", "./card-normal.json"].map((f) => require(f).oracle_id); console.log(encodeURIComponent(`game:arena (${ids.map((id) => `oracleid:${id}`).join(" or ")})`))')
get search-arena-printings.json "/cards/search?q=$PRINTS_Q&unique=prints"

# Added for GitHub sync: real responses from the GitHub REST API, from a
# public repository and with no token (and one with a token that is not
# valid). These requests send curl's default User-Agent.
GH="https://api.github.com"
GH_ACCEPT="application/vnd.github+json"
GH_VERSION="2022-11-28"
gh_get() { # gh_get <file> <path> [token]
  if [ -n "${3:-}" ]; then
    curl -sS -H "Accept: $GH_ACCEPT" -H "X-GitHub-Api-Version: $GH_VERSION" -H "Authorization: Bearer $3" "$GH$2" -o "$1"
  else
    curl -sS -H "Accept: $GH_ACCEPT" -H "X-GitHub-Api-Version: $GH_VERSION" "$GH$2" -o "$1"
  fi
  echo "saved $1"
  sleep 0.6
}
gh_get github-repo.json "/repos/octocat/Hello-World"
gh_get github-contents.json "/repos/octocat/Hello-World/contents/README"
gh_get github-contents-404.json "/repos/octocat/Hello-World/contents/no-such-file.json"
gh_get github-401.json "/repos/octocat/Hello-World" "not-a-real-token"
# Added for backups on GitHub: a folder listing.
gh_get github-dir.json "/repos/octocat/Spoon-Knife/contents/"

# Added for deck import: printings by set and collector number (including
# the Arena code DAR, which is not a Scryfall set code), then cards by name.
post collection-import-printings.json "/cards/collection" \
  '{"identifiers":[{"set":"thb","collector_number":"9"},{"set":"iko","collector_number":"226"},{"set":"eld","collector_number":"235"},{"set":"iko","collector_number":"262"},{"set":"thb","collector_number":"37"},{"set":"fdn","collector_number":"227"},{"set":"dom","collector_number":"1"},{"set":"dar","collector_number":"1"}]}'
post collection-import-names.json "/cards/collection" \
  '{"identifiers":[{"name":"Fire // Ice"},{"name":"Bonecrusher Giant"},{"name":"Delver of Secrets"},{"name":"llanowar elves"},{"name":"Lurrus of the Dream Den"},{"name":"Not A Real Card"},{"name":"Daxos, Blessed by the Sun"},{"name":"Opt"}]}'
# The full name of a split card is not found by name, so try the faces.
post collection-import-faces.json "/cards/collection" \
  '{"identifiers":[{"name":"Fire"},{"name":"Bonecrusher Giant // Stomp"},{"name":"Delver of Secrets // Insectile Aberration"},{"name":"Ice"}]}'
