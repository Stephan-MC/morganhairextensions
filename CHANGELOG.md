# Changelog

## [1.7.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.6.0...v1.7.0) (2027-01-02)


### Features

* **shared:** Added server and browser HTTP interceptors ([0558390](https://github.com/Stephan-MC/morganhairextensions/commit/0558390bbc2aaba6a181f6fd820a168491d203c1))
* **shared:** Revamped Thumbnail component with NgOptimizedImage support ([bb41ab0](https://github.com/Stephan-MC/morganhairextensions/commit/bb41ab02217a0b8ccf4cd00017455e81683688c8))
* **web:** Used morgan-thumbnail for wig detail gallery ([83e039f](https://github.com/Stephan-MC/morganhairextensions/commit/83e039f2d3677fad46665c232886df76d803a1d0))
* Wired server and browser interceptors into web and admin apps ([48e5bb1](https://github.com/Stephan-MC/morganhairextensions/commit/48e5bb1d513d7d9c2efd445391946e1ade6d5fbf))


### Bug Fixes

* **admin:** Added missing domain field to environment configs ([62d1252](https://github.com/Stephan-MC/morganhairextensions/commit/62d1252fafcafc3f5260c61851e3aa4a7c0da96b))
* **shared:** Defaulted thumbnail placeholder input to false ([68d4eb0](https://github.com/Stephan-MC/morganhairextensions/commit/68d4eb09497d7ed5530983559e7e370897cf8515))
* **web:** Enabled SSR data fetching and reactive meta tags for wig pages ([b6e1870](https://github.com/Stephan-MC/morganhairextensions/commit/b6e187008bc6ea1f16c7e529b69530f9a56d746d))
* **web:** Handled full CDN URLs in custom Cloudflare IMAGE_LOADER ([a31bde9](https://github.com/Stephan-MC/morganhairextensions/commit/a31bde984508997e97e0bd8947a9afab61fa7025))
* **web:** Matched CDN hostname regardless of scheme in IMAGE_LOADER ([2193a48](https://github.com/Stephan-MC/morganhairextensions/commit/2193a482f8752a2314fbce50182c142f52141e51))


### Performance Improvements

* **web:** Added lazy loading, async decoding, and sizes to image templates ([c9924e2](https://github.com/Stephan-MC/morganhairextensions/commit/c9924e27056a9be3afeeadf38f3293845de60e29))

## [1.6.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.5.0...v1.6.0) (2027-01-01)


### Features

* Added Cloudflare image loader. ([29cd2cc](https://github.com/Stephan-MC/morganhairextensions/commit/29cd2cc70caf4721eb70027e131917f9c447aab9))
* **web:** Added global Atelier overrides for Angular Material components ([fe40dfe](https://github.com/Stephan-MC/morganhairextensions/commit/fe40dfeb6db4877bc4c73077a68bc39e0e5d6e00))
* **web:** Added legal and contact links to footer ([2bc65d1](https://github.com/Stephan-MC/morganhairextensions/commit/2bc65d1df30c53344998c35fe8dd9d05314053a3))
* **web:** Added login and signup pages from Stitch design ([966cfb3](https://github.com/Stephan-MC/morganhairextensions/commit/966cfb3b6348fdbfd493ef8624f72e54e8952e5e))
* **web:** Added Morgan Hair Atelier design tokens and fonts ([fdd2b65](https://github.com/Stephan-MC/morganhairextensions/commit/fdd2b65946eba47a36bc5442bc44a30c63df3a8e))
* **web:** Added privacy policy, terms and conditions, and refund policy pages ([2b25a38](https://github.com/Stephan-MC/morganhairextensions/commit/2b25a38d50fc49032d7dd0b24525f0911bd3524d))
* **web:** Linked navbar account icon to login page ([3b7bff0](https://github.com/Stephan-MC/morganhairextensions/commit/3b7bff078880e1b8bbde17be89bd9be919b75877))
* **web:** Restricted Cloudflare image loader to production and capped breakpoints ([1fd2159](https://github.com/Stephan-MC/morganhairextensions/commit/1fd215985cd23aac0221fd814ba420fd4fe867a8))
* **web:** Revamped about page to match Stitch Atelier design ([850614f](https://github.com/Stephan-MC/morganhairextensions/commit/850614f3065f11cc72ddb59ed711bd6dbca7b52b))
* **web:** Revamped app shell header and footer ([2dc64e3](https://github.com/Stephan-MC/morganhairextensions/commit/2dc64e36307833239b887c7cbd10e116f10bead0))
* **web:** Revamped checkout page to match Stitch Atelier design ([86aaf82](https://github.com/Stephan-MC/morganhairextensions/commit/86aaf82a680273701f2aa20b6b72f1a84828020a))
* **web:** Revamped contact page to match Stitch Atelier design ([0fbff45](https://github.com/Stephan-MC/morganhairextensions/commit/0fbff4567d49e5dc99e933dab36d49431d05463d))
* **web:** Revamped landing page and wig card component ([b7c7d85](https://github.com/Stephan-MC/morganhairextensions/commit/b7c7d85a26a2da71c0ab11028484892962354191))
* **web:** Revamped shop collection page with sticky filters ([cdb75f6](https://github.com/Stephan-MC/morganhairextensions/commit/cdb75f683fb4cdb69d537d9c251128effd9cb8b7))
* **web:** Revamped shopping cart page to match Stitch Atelier design ([eea717f](https://github.com/Stephan-MC/morganhairextensions/commit/eea717f8ff4eb94082a0d1ac5d3c35b244feaf60))
* **web:** Switched shop filters to Material chips and commit-on-release slider ([f768996](https://github.com/Stephan-MC/morganhairextensions/commit/f768996707dab16a165faec9440e220f34ca2749))


### Bug Fixes

* ... ([331335e](https://github.com/Stephan-MC/morganhairextensions/commit/331335e745adff10b2bad11cd155b6c906a7d9fc))
* ... ([abd0f91](https://github.com/Stephan-MC/morganhairextensions/commit/abd0f9177a93e5a040f868210a96d94969faa18d))
* Added missing module from shared library ([546a00f](https://github.com/Stephan-MC/morganhairextensions/commit/546a00fe90696377eb2090bb2bc2bff0c7bad248))
* Added missing module from shared library ([18de2a6](https://github.com/Stephan-MC/morganhairextensions/commit/18de2a66df7b988416de4b9dc966778d7e6dc13b))
* **checkout:** Migrated checkout page form Field to FormField ([539469f](https://github.com/Stephan-MC/morganhairextensions/commit/539469f9f9b255f4df53d6f31bc4045fe15fa5a6))
* Enforce bun 1.5.x on vercel ([ad6194d](https://github.com/Stephan-MC/morganhairextensions/commit/ad6194de81ed3256aac79bac14b9b53423fd3b9e))
* Fixed build command for vercel ([77acab6](https://github.com/Stephan-MC/morganhairextensions/commit/77acab661e859ce4834ff50cd902ffcdff4f218c))
* Minor patches ([cda43fd](https://github.com/Stephan-MC/morganhairextensions/commit/cda43fd7f3e729c40a37accd9e4ec517bb02064c))
* Removed unused property from vercel config ([e1bd1c6](https://github.com/Stephan-MC/morganhairextensions/commit/e1bd1c62f96025f0f2aad8454c04fe290aabcc77))
* Switched wig/* routes to server render mode ([ca87854](https://github.com/Stephan-MC/morganhairextensions/commit/ca87854b5b7783e71565f0ed89f431e93303afe0))
* Updated image urls to use https ([7cf1186](https://github.com/Stephan-MC/morganhairextensions/commit/7cf1186df42fb9210d9624a4204b3b338e76b466))
* Updated pages title in contact and about page ([38b2150](https://github.com/Stephan-MC/morganhairextensions/commit/38b215033b1a3ff0d98fb2b48d97ec126eb9f80f))
* **vercel:** Update admin app route forwarding ([cf89023](https://github.com/Stephan-MC/morganhairextensions/commit/cf89023805bca3b9206438f949c75d5ca0a90a2d))
* **web:** Allowed sticky positioning inside sidenav shell ([98fe2b9](https://github.com/Stephan-MC/morganhairextensions/commit/98fe2b9e84766781433573a2c75ac032ddfb194a))

## [1.5.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.4.0...v1.5.0) (2025-12-22)


### Features

* Added about page ([2bc139b](https://github.com/Stephan-MC/morganhairextensions/commit/2bc139bc11d6d6f7e2f574c5e99efcd57425ecf9))
* Added contact page ([bb0d389](https://github.com/Stephan-MC/morganhairextensions/commit/bb0d389ee6732b8db38cb4b7719c4dbf16ae2400))
* Added contact page ([62ab713](https://github.com/Stephan-MC/morganhairextensions/commit/62ab713cf5dbea446b61a58498101223b8974973))
* Added DB and cart services ([8e08ee8](https://github.com/Stephan-MC/morganhairextensions/commit/8e08ee8a249ba46f5b765dc68a93ff51cfa4552a))
* Added wig related services ([4ac47d8](https://github.com/Stephan-MC/morganhairextensions/commit/4ac47d8c8e2e89680ee1598654a3e65bddabfe8e))


### Bug Fixes

* ... ([afb7b73](https://github.com/Stephan-MC/morganhairextensions/commit/afb7b73943a204ae46a5f99850324d66f02d10ef))
* Added required interceptor ([9cb2b8b](https://github.com/Stephan-MC/morganhairextensions/commit/9cb2b8b68d2406587642e728b98ae136f58300ac))
* Added yarn.lock for firebase app hosting ([f103ea3](https://github.com/Stephan-MC/morganhairextensions/commit/f103ea3ca6214c53a4569280b1c5303af964c32a))
* Adjusted environment files ([94d564f](https://github.com/Stephan-MC/morganhairextensions/commit/94d564fcd91a6ae85f825db43dc89b223aab3392))
* Cart not more redundant ([a670eb5](https://github.com/Stephan-MC/morganhairextensions/commit/a670eb53f3fcb43f80aa3368b5a99c13c2a7fe5b))
* Checkout button now redirects to payments page ([d35ed15](https://github.com/Stephan-MC/morganhairextensions/commit/d35ed152d5c8fe9e0731db5018b756f7fb2bc584))
* enhanced filtering on the shop page ([298d857](https://github.com/Stephan-MC/morganhairextensions/commit/298d857d2655840154aafc78e9c2580abbd2d21b))
* Fixed filters from shop page ([e5a0014](https://github.com/Stephan-MC/morganhairextensions/commit/e5a0014fb080e796b9405aae0bc5a6b61a2e0392))
* Fixed issue with requireSync ([1ff1485](https://github.com/Stephan-MC/morganhairextensions/commit/1ff1485eb07e65ef71b06b04e3a507a1c3a13184))
* Fixed issue with requireSync failing ([2bdc7d5](https://github.com/Stephan-MC/morganhairextensions/commit/2bdc7d5e3821e52b80d29cf03b2ebe3065e34075))
* Fixed issue with sidenav when page shrinks or has no content ([d880711](https://github.com/Stephan-MC/morganhairextensions/commit/d8807112a38ca57c3253a04e57cbbc8562b2f46c))
* Increased thumbnails sizes ([b28109b](https://github.com/Stephan-MC/morganhairextensions/commit/b28109ba713acb835462a8c6fae0a649343018e9))
* Migrated home page to use wig card componet ([3b2ce15](https://github.com/Stephan-MC/morganhairextensions/commit/3b2ce15e5c08ed30bd4f6f67a2d6f45fa66a86c9))
* Refactored methods of the cart service ([ea8c282](https://github.com/Stephan-MC/morganhairextensions/commit/ea8c282df67d9c4c726a5bc8029f2762395168c6))
* Resover now works in SSR mode ([108edad](https://github.com/Stephan-MC/morganhairextensions/commit/108edadf04458a35b8202778194fa098cf7b5a57))
* Revamped some missing services ([3076689](https://github.com/Stephan-MC/morganhairextensions/commit/30766899f108ee0b7fac82206affde6f8eb35d46))
* Updated the about page ([bb45011](https://github.com/Stephan-MC/morganhairextensions/commit/bb45011ab8c459c522e1d619e59551c6a8921353))
* **web:** Home page now renders using SSR ([79961e2](https://github.com/Stephan-MC/morganhairextensions/commit/79961e20d2eafdb004383b1d00249994871210d7))

## [1.4.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.3.0...v1.4.0) (2025-11-04)


### Features

* Added a hairType Service ([cf8894b](https://github.com/Stephan-MC/morganhairextensions/commit/cf8894b5bb4239ae6d27f37f6153d5c164863095))
* Added an og:image for the site ([d35782c](https://github.com/Stephan-MC/morganhairextensions/commit/d35782c6166a7b57acf190bf7cca79e2c6f3fdbe))
* Added another filter for `lace` in the wig resolver ([bd2ceff](https://github.com/Stephan-MC/morganhairextensions/commit/bd2ceffb5fee62ed145b67b7a3c36f6a0a63b77e))
* The shop page now filters wig results based on route queryParams ([06e0b3b](https://github.com/Stephan-MC/morganhairextensions/commit/06e0b3bafc08eb9cff73504874328c1e0180595f))
* The wig page is now partially dynamic ([567b964](https://github.com/Stephan-MC/morganhairextensions/commit/567b964e4128c28f6d488c02f91a61ce292ad104))
* Wig service now fetches popular and featured wigs ([48adc57](https://github.com/Stephan-MC/morganhairextensions/commit/48adc57a77a0ea3647a715219b6074b9018e8152))


### Bug Fixes

* Added routes titles ([d15b667](https://github.com/Stephan-MC/morganhairextensions/commit/d15b66721fe2dec4058e672190d3830bdadfe89f))
* Adjusted wrongly formed cannonical URLs ([38ad584](https://github.com/Stephan-MC/morganhairextensions/commit/38ad5846398abfb409ce6c3365f81a9e0fdc4dc3))
* Fixed input labels not showing ([3364dac](https://github.com/Stephan-MC/morganhairextensions/commit/3364dacf05109e429dc21d32d2ae05ef02a36e38))
* Fixed paginated data counts on the shop page ([3035f84](https://github.com/Stephan-MC/morganhairextensions/commit/3035f848f008b7fb9354267ebb3dbe344dda4ec7))
* HairType models now has slugs ([6c13e09](https://github.com/Stephan-MC/morganhairextensions/commit/6c13e09407e9e07aacfc7f84f0df5598b32e0f85))

## [1.3.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.2.0...v1.3.0) (2025-11-03)


### Features

* Added models to the system ([b4e3eb8](https://github.com/Stephan-MC/morganhairextensions/commit/b4e3eb82846610463986247555c4455f7d4ccab0))
* Added resolvers for wigs ([9b176cf](https://github.com/Stephan-MC/morganhairextensions/commit/9b176cff359a05c1f50c2f547774515f10cd3f96))
* Created a wig services ([ef96862](https://github.com/Stephan-MC/morganhairextensions/commit/ef96862e73d525be2d5a8a80b6885ec1d5897f8c))
* Enabled componentInputBinding to get resolved datas in to components as input ([f4b202c](https://github.com/Stephan-MC/morganhairextensions/commit/f4b202cd652e378061c0c6a987e685b908646ed1))
* Revamped the shop page ([170a22b](https://github.com/Stephan-MC/morganhairextensions/commit/170a22bf8a956403b2d8399224ebeb11ce55e9d5))
* **web:** Added environments ([2756673](https://github.com/Stephan-MC/morganhairextensions/commit/275667382fb1107357091771e5c307730f8f7959))

## [1.2.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.1.1...v1.2.0) (2025-11-02)


### Features

* Added checkout page ([5c4d7cd](https://github.com/Stephan-MC/morganhairextensions/commit/5c4d7cdb031b94ddaef45933f30b0e19a7514e73))
* Added CI/CD for creating releases ([ac13087](https://github.com/Stephan-MC/morganhairextensions/commit/ac130875a9121aef71275349798084c1abda797d))
* Added material theme ([bc03ee4](https://github.com/Stephan-MC/morganhairextensions/commit/bc03ee47639d7de83aabf3b338ee5b9a2795a9a6))
* Added schematics to generate all components templates as .ng.html ([5ad7016](https://github.com/Stephan-MC/morganhairextensions/commit/5ad70166f9a613ec19ada309fd7c61e5fd77e93c))
* Added shared environments ([f06fb1f](https://github.com/Stephan-MC/morganhairextensions/commit/f06fb1f5a0ead1e31132f3e7405766518bfe2bbc))
* Added tailwindcss page for icons ([3de60d7](https://github.com/Stephan-MC/morganhairextensions/commit/3de60d7ded3e7db0874fad25ad5bd79e84f2602a))
* Added the cart and the landing page ([dbda5eb](https://github.com/Stephan-MC/morganhairextensions/commit/dbda5ebaa06d96422f964f1b5ab90d628f309667))
* Added vercel configs and serverless functions ([f4251c6](https://github.com/Stephan-MC/morganhairextensions/commit/f4251c654a51e2ea617d2b36f86ee4ba217e1f01))
* Configured tailwindcss for the web app ([4153ee4](https://github.com/Stephan-MC/morganhairextensions/commit/4153ee432a5c9abbbbd7869119bfeff938d640c9))
* Configured tailwindcss for the web app ([ea74ee5](https://github.com/Stephan-MC/morganhairextensions/commit/ea74ee5442ce391645de2920e18ac192a4da9f28))
* Created the shop page ([b4e6c3e](https://github.com/Stephan-MC/morganhairextensions/commit/b4e6c3ef4b94e1a97a624b520d561f0166719d77))
* Enabled light/dark mode ([c3db3b8](https://github.com/Stephan-MC/morganhairextensions/commit/c3db3b82102181f6e904ac77c8aa924b2d8c7d03))
* Generated the admin app ([7cc3635](https://github.com/Stephan-MC/morganhairextensions/commit/7cc36355d41df76d8c8956f35abd8648e219ff40))
* Generated the web app. ([5c05499](https://github.com/Stephan-MC/morganhairextensions/commit/5c05499f8e1911b4ec9c59670795bfd22496a579))
* Updated routes ([05f3219](https://github.com/Stephan-MC/morganhairextensions/commit/05f321919e188114f885fbe750d4fca646e2e688))


### Bug Fixes

* Adjusted github workflow ([26e8cae](https://github.com/Stephan-MC/morganhairextensions/commit/26e8caeae895d967de66d9e6a0bf4fb93abd7a8b))
* Adjusted tailwindcss issue ([c23443d](https://github.com/Stephan-MC/morganhairextensions/commit/c23443d3d4dc2ec5b300450b4adc4189720f60b8))
* Cart page now has link to checkout page ([4d41ebe](https://github.com/Stephan-MC/morganhairextensions/commit/4d41ebec40f26515da4e0edd0fea90436a7d56ac))
* Changed applications default ports ([bea9524](https://github.com/Stephan-MC/morganhairextensions/commit/bea9524a13fee32e8d63c971015fcd844da0993b))
* Revamped the UI of the shop page and adjusted loading spinner ([7ee586a](https://github.com/Stephan-MC/morganhairextensions/commit/7ee586a0d044c3bae2614e00c7a6792cca0a2d52))

## [1.1.1](https://github.com/Stephan-MC/morganhairextensions/compare/v1.1.0...v1.1.1) (2025-11-01)


### Bug Fixes

* Adjusted tailwindcss issue ([c23443d](https://github.com/Stephan-MC/morganhairextensions/commit/c23443d3d4dc2ec5b300450b4adc4189720f60b8))

## [1.1.0](https://github.com/Stephan-MC/morganhairextensions/compare/v1.0.0...v1.1.0) (2025-11-01)


### Features

* Added the cart and the landing page ([dbda5eb](https://github.com/Stephan-MC/morganhairextensions/commit/dbda5ebaa06d96422f964f1b5ab90d628f309667))

## 1.0.0 (2025-11-01)


### Features

* Added CI/CD for creating releases ([ac13087](https://github.com/Stephan-MC/morganhairextensions/commit/ac130875a9121aef71275349798084c1abda797d))
* Added schematics to generate all components templates as .ng.html ([5ad7016](https://github.com/Stephan-MC/morganhairextensions/commit/5ad70166f9a613ec19ada309fd7c61e5fd77e93c))
* Added vercel configs and serverless functions ([f4251c6](https://github.com/Stephan-MC/morganhairextensions/commit/f4251c654a51e2ea617d2b36f86ee4ba217e1f01))
* Configured tailwindcss for the web app ([4153ee4](https://github.com/Stephan-MC/morganhairextensions/commit/4153ee432a5c9abbbbd7869119bfeff938d640c9))
* Generated the admin app ([7cc3635](https://github.com/Stephan-MC/morganhairextensions/commit/7cc36355d41df76d8c8956f35abd8648e219ff40))
* Generated the web app. ([5c05499](https://github.com/Stephan-MC/morganhairextensions/commit/5c05499f8e1911b4ec9c59670795bfd22496a579))


### Bug Fixes

* Adjusted github workflow ([26e8cae](https://github.com/Stephan-MC/morganhairextensions/commit/26e8caeae895d967de66d9e6a0bf4fb93abd7a8b))
* Changed applications default ports ([bea9524](https://github.com/Stephan-MC/morganhairextensions/commit/bea9524a13fee32e8d63c971015fcd844da0993b))
