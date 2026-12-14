/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "4ca3d30ab038211c921e050e2e4c7146"
  }, {
    "url": "pwa-512x512.png",
    "revision": "058d7c4f3cdc553d8032ffd03c554e12"
  }, {
    "url": "pwa-192x192.png",
    "revision": "bd5ced0e7c575115a133f2b8d2a82ebb"
  }, {
    "url": "privacy.html",
    "revision": "720bddd21fc83da5aa79fe7bac96ad5b"
  }, {
    "url": "index.html",
    "revision": "2f2ed636a4b3fd6048185d2588177958"
  }, {
    "url": "icon.svg",
    "revision": "20a12a652da013de104764196f41b228"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "863a838ff87f10b3e7d3b326ec9467f1"
  }, {
    "url": "src/assets/images/tasbih_beads_stone_1796684332914.jpg",
    "revision": "21fd992313039777f4392539e1da3a74"
  }, {
    "url": "src/assets/images/islamic_sanctuary_arch_1796684332982.jpg",
    "revision": "bc2a756bb99944a701dc7494609b9cb4"
  }, {
    "url": "src/assets/images/arabesque_manuscript_art_1796684332412.jpg",
    "revision": "dd4410926adbe4182f3b82f1896639cd"
  }, {
    "url": "assets/web-CMuiWKvF.js",
    "revision": null
  }, {
    "url": "assets/index-CK_0E5xy.js",
    "revision": null
  }, {
    "url": "assets/index-BGmXe8E8.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "863a838ff87f10b3e7d3b326ec9467f1"
  }, {
    "url": "icon.svg",
    "revision": "20a12a652da013de104764196f41b228"
  }, {
    "url": "pwa-192x192.png",
    "revision": "bd5ced0e7c575115a133f2b8d2a82ebb"
  }, {
    "url": "pwa-512x512.png",
    "revision": "058d7c4f3cdc553d8032ffd03c554e12"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "4ca3d30ab038211c921e050e2e4c7146"
  }, {
    "url": "manifest.webmanifest",
    "revision": "df3d35998fefb70971859fd9474451e1"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
