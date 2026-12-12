const lines = require("fs").readFileSync(0, "utf8").split("\n");
// TODO (cache-basics): implement per the lesson description.

let capacity = 0;
let lruHits = 0;
const lruCache = new Set();

const fifoCache = new Set();
let fifoHits = 0;

const lfuCache = new Map();
let  lfuHits = 0;


function accessLRU(key) {
  if(capacity <= 0) return;
  if(lruCache.has(key)) {
    lruHits++;
    lruCache.delete(key);
    lruCache.add(key);
  } else {
    if(lruCache.size >= capacity) {
      const old = lruCache.keys().next().value;
      lruCache.delete(old);
    }
    lruCache.add(key);
  }
}

function accessFIFO(key) {
  if(capacity <= 0) return;

  if(fifoCache.has(key)) {
    fifoHits++;

  } else {
     if(fifoCache.size >= capacity) {
      const old = fifoCache.keys().next().value;
      fifoCache.delete(old);


  }

  fifoCache.add(key);
}
}

function accessLFU(key) {
  if(capacity <= 0) return;

  if(lfuCache.has(key)) {
    lfuHits++;

    const count = lfuCache.get(key) + 1;
    lfuCache.delete(key);
    lfuCache.set(key, count);
  }
  else {
    if (lfuCache.size >= capacity) {
    let minFrequency = Infinity;
    let evictKey = null;

    for (const [key, freq] of lfuCache.entries()) {
      if(freq < minFrequency) {
        minFrequency = freq;
        evictKey = key;
      }
      
    }
    lfuCache.delete(evictKey);
  }
  lfuCache.set(key, 1);
  }
}

for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed) continue;

  const [cmd, arg] = trimmed.split(/\s+/);

  if (cmd === "CAP") {
    capacity = Number(arg);
    lruCache.clear();
    fifoCache.clear();
    lfuCache.clear();
  } else if (cmd === "ACCESS") {
    accessLRU(arg);
    accessFIFO(arg);
    accessLFU(arg);
  } else if (cmd === "STATS") {
    console.log(`lru_hits=${lruHits} fifo_hits=${fifoHits} lfu_hits=${lfuHits}`);
  }
  
}
