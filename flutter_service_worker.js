'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "f8f9b69b0e8e8bd1affb2208803fb9f0",
"assets/AssetManifest.bin.json": "45551f1fdb671a1e0d563c24292c4982",
"assets/assets/counties.geojson": "be212183e66ed94abd691145801677c3",
"assets/assets/score_images/Alameda_CA_AC_Score.png": "86f596f3a73cbe4639f1496a872ba9cf",
"assets/assets/score_images/Alameda_CA_E_Score.png": "1b3e69f22ebec2d533f46d538bbae70d",
"assets/assets/score_images/Alameda_CA_H_Score.png": "4b689f2603063e723418e6b45c208eef",
"assets/assets/score_images/Alameda_CA_MHRI_Score.png": "0818ff5e1ab301ad0d4b1997dd8ebccd",
"assets/assets/score_images/Alameda_CA_S_Score.png": "c033e6c9a579cf5836d3f39e19d4f246",
"assets/assets/score_images/Benton_OR_AC_Score.png": "dbb7f4323c7531558c278f39dd4ce1ba",
"assets/assets/score_images/Benton_OR_E_Score.png": "1fe3028970094217b53315582e661d96",
"assets/assets/score_images/Benton_OR_H_Score.png": "a5700007a801543acb051bd327710524",
"assets/assets/score_images/Benton_OR_MHRI_Score.png": "78f695b8a9ff1a885030d375ee46b461",
"assets/assets/score_images/Benton_OR_S_Score.png": "4cd80902cdc8431be8b485dcc3913823",
"assets/assets/score_images/Clackamas_OR_AC_Score.png": "1db9aa17fb6ed9ae83f797eb30f5bce3",
"assets/assets/score_images/Clackamas_OR_E_Score.png": "9ff4b2493d1042680a3c9d3bbc592d40",
"assets/assets/score_images/Clackamas_OR_H_Score.png": "ef8f46959d85fcf6db83e20797dda927",
"assets/assets/score_images/Clackamas_OR_MHRI_Score.png": "3ccf254de46c35505170720883de764b",
"assets/assets/score_images/Clackamas_OR_S_Score.png": "008f657e90f84ed6e3f50772abd61fe6",
"assets/assets/score_images/Clallam_WA_AC_Score.png": "74ec5fa1cbefbb8e576e4ba505003003",
"assets/assets/score_images/Clallam_WA_E_Score.png": "fec5c626db6eea8b2513387665601654",
"assets/assets/score_images/Clallam_WA_H_Score.png": "fddde0f22ac35c760a185dc2dae88aa8",
"assets/assets/score_images/Clallam_WA_MHRI_Score.png": "eb75829f0bdc7a738899aa5600bdf6d2",
"assets/assets/score_images/Clallam_WA_S_Score.png": "0abd1109691bb1305a9eb8d3402f3782",
"assets/assets/score_images/Clark_WA_AC_Score.png": "23e3a4a40a2ab8bfe935e68974736cde",
"assets/assets/score_images/Clark_WA_E_Score.png": "62c4aae2e1ec6657b09d68994248351e",
"assets/assets/score_images/Clark_WA_H_Score.png": "aa00788cd2a1118cbf2314f4ecaaa94c",
"assets/assets/score_images/Clark_WA_MHRI_Score.png": "7dc58a3149fc16e1c38ef7aee17c3aee",
"assets/assets/score_images/Clark_WA_S_Score.png": "5dbee115bef2a07c4efbe14dd300be3d",
"assets/assets/score_images/Clatsop_OR_AC_Score.png": "ccda745fe6aa2ec3f82dad4937f8de48",
"assets/assets/score_images/Clatsop_OR_E_Score.png": "92d4f2cd1776834a51eff29f61dd9e6d",
"assets/assets/score_images/Clatsop_OR_H_Score.png": "860aaee7a4573120bfe8011921294840",
"assets/assets/score_images/Clatsop_OR_MHRI_Score.png": "5d89d6b195c84d2f12a051ea67246053",
"assets/assets/score_images/Clatsop_OR_S_Score.png": "ce7577ec7809ab21fad56908c5bee245",
"assets/assets/score_images/Columbia_OR_AC_Score.png": "e849c590155f90a801e7206975c1317f",
"assets/assets/score_images/Columbia_OR_E_Score.png": "d099fd44eea590711a4a71d18ff02eae",
"assets/assets/score_images/Columbia_OR_H_Score.png": "9c83a2cefcf8020ecf77a532ba31d380",
"assets/assets/score_images/Columbia_OR_MHRI_Score.png": "1f4aa5dfd58105c6bdc40fdc948e9f91",
"assets/assets/score_images/Columbia_OR_S_Score.png": "cf347f3098b233515ceb09fb7902ee03",
"assets/assets/score_images/Contra_Costa_CA_AC_Score.png": "6bd8147e47743fdabc392f70f01db972",
"assets/assets/score_images/Contra_Costa_CA_E_Score.png": "46db0caae6523ac4d428db72c09f821e",
"assets/assets/score_images/Contra_Costa_CA_H_Score.png": "b205f47effb1ccc59b9176ac84acc0f0",
"assets/assets/score_images/Contra_Costa_CA_MHRI_Score.png": "7c4e72f4efb232d85223dfcadd079a9e",
"assets/assets/score_images/Contra_Costa_CA_S_Score.png": "e1db9644e73af79c9b59dd3a3fc8be18",
"assets/assets/score_images/Coos_OR_AC_Score.png": "2be7f3ae336978c7615138a0922e32ea",
"assets/assets/score_images/Coos_OR_E_Score.png": "4ca88915625b7215f54f8e876733904d",
"assets/assets/score_images/Coos_OR_H_Score.png": "40112c16e5a4358f67c2fb1e58df841e",
"assets/assets/score_images/Coos_OR_MHRI_Score.png": "0c2074d8b162f0e337d9cbdfd302d1fd",
"assets/assets/score_images/Coos_OR_S_Score.png": "270e9a54b1d60d4a62acd97c5543b5a6",
"assets/assets/score_images/Cowlitz_WA_AC_Score.png": "6305c8cf6dad8a981f38b9ad22e9e27f",
"assets/assets/score_images/Cowlitz_WA_E_Score.png": "92a66cba426705fd409476772b4d3cb2",
"assets/assets/score_images/Cowlitz_WA_H_Score.png": "fc5470532553ba824bafa7036ffdbf2f",
"assets/assets/score_images/Cowlitz_WA_MHRI_Score.png": "97c5c227c7e3cd143158c03819297918",
"assets/assets/score_images/Cowlitz_WA_S_Score.png": "c1433bcf3a912bec5455d4fcfa056f4b",
"assets/assets/score_images/Curry_OR_AC_Score.png": "e44124023823369ba13406b62796897d",
"assets/assets/score_images/Curry_OR_E_Score.png": "653b506bc12987cd2069f28b392ea155",
"assets/assets/score_images/Curry_OR_H_Score.png": "100172ccf3c2cd8199deb89b155f37ae",
"assets/assets/score_images/Curry_OR_MHRI_Score.png": "b85e827981744c5869ab0d6b6f88406a",
"assets/assets/score_images/Curry_OR_S_Score.png": "7bd0fc01607a24e47553478fae71e1e5",
"assets/assets/score_images/Del_Norte_CA_AC_Score.png": "e1bc75968434eba817cf2df6d3a069cd",
"assets/assets/score_images/Del_Norte_CA_E_Score.png": "ea7352ce6578dd07462eac285a721d88",
"assets/assets/score_images/Del_Norte_CA_H_Score.png": "cc0a9f5a21cc0606ee28c079b510859c",
"assets/assets/score_images/Del_Norte_CA_MHRI_Score.png": "bae8bbf4cc0349e46d403119cd1ebb3a",
"assets/assets/score_images/Del_Norte_CA_S_Score.png": "c35d17508bc62909f0d3d3681fc8ccf7",
"assets/assets/score_images/Douglas_OR_AC_Score.png": "cd7d5afe45dd0ef18e94403545ce7509",
"assets/assets/score_images/Douglas_OR_E_Score.png": "342bc50740748365a26f5e9e68002a65",
"assets/assets/score_images/Douglas_OR_H_Score.png": "29622853827bed2e0dcb3f80cb815658",
"assets/assets/score_images/Douglas_OR_MHRI_Score.png": "e87b507d18c1a3cae5810183804df488",
"assets/assets/score_images/Douglas_OR_S_Score.png": "5ac2959826efd41ae785d3e8d8dc0b29",
"assets/assets/score_images/Grays_Harbor_WA_AC_Score.png": "e0652d8e8965acbe3168054024067c69",
"assets/assets/score_images/Grays_Harbor_WA_E_Score.png": "9943154bda79510a9dc5608544883eba",
"assets/assets/score_images/Grays_Harbor_WA_H_Score.png": "8ac9e4d23158ad150bde4f380ca2ea78",
"assets/assets/score_images/Grays_Harbor_WA_MHRI_Score.png": "205f0a8f087437cdd075994c848d2047",
"assets/assets/score_images/Grays_Harbor_WA_S_Score.png": "5ee5b831a56db6a3fff3d7121594f4f2",
"assets/assets/score_images/Humboldt_CA_AC_Score.png": "0fb145f70d6705a51480b754db404607",
"assets/assets/score_images/Humboldt_CA_E_Score.png": "b8ce0968dc29520c15c15d9866812692",
"assets/assets/score_images/Humboldt_CA_H_Score.png": "de6ec76975fb7e4fd1a1290863bd53d4",
"assets/assets/score_images/Humboldt_CA_MHRI_Score.png": "5929633c386e2c3fd17cbc552a00f97c",
"assets/assets/score_images/Humboldt_CA_S_Score.png": "128061aa7923518857d1f66bbcc30f63",
"assets/assets/score_images/Island_WA_AC_Score.png": "d98f5daedce5755a11c0a90add175071",
"assets/assets/score_images/Island_WA_E_Score.png": "22e7052dd367930779a5d8e8cdb3a9cb",
"assets/assets/score_images/Island_WA_H_Score.png": "9b97b081682d43f96b4d68d4c192cb65",
"assets/assets/score_images/Island_WA_MHRI_Score.png": "0220a68d2976557b6ddccebd9e04d7f7",
"assets/assets/score_images/Island_WA_S_Score.png": "01865d618984bb035f199007c5907d24",
"assets/assets/score_images/Jefferson_WA_AC_Score.png": "cf2f1774b0e79aa36e1caf71b2743f60",
"assets/assets/score_images/Jefferson_WA_E_Score.png": "499784502249f0878535bd3f8e65efb1",
"assets/assets/score_images/Jefferson_WA_H_Score.png": "60b8309e4eccf026b2c46892d2019425",
"assets/assets/score_images/Jefferson_WA_MHRI_Score.png": "2118e399f5a510dd2f833511d67e2619",
"assets/assets/score_images/Jefferson_WA_S_Score.png": "c89418f946b83e2ca4fb0880654ef10d",
"assets/assets/score_images/Josephine_OR_AC_Score.png": "49ab5aec3c8267aac4be34c3a6494ea0",
"assets/assets/score_images/Josephine_OR_E_Score.png": "61b4e60b99b93ba4cedf898797234dd3",
"assets/assets/score_images/Josephine_OR_H_Score.png": "52d9ed36f042625bdf07f68c25151206",
"assets/assets/score_images/Josephine_OR_MHRI_Score.png": "3188671e64288d7d2dddc6896d64a64a",
"assets/assets/score_images/Josephine_OR_S_Score.png": "5c8b2d10efd28ee350db2ad4373d1a95",
"assets/assets/score_images/King_WA_AC_Score.png": "40bb2b5382483915839ef4b2962f99d0",
"assets/assets/score_images/King_WA_E_Score.png": "b38d1689403c94bbc89ffd2c43bcc162",
"assets/assets/score_images/King_WA_H_Score.png": "5018d3671965a416e3232ded89e15d49",
"assets/assets/score_images/King_WA_MHRI_Score.png": "f14c5afbdda2b0313a9aa1a081018abc",
"assets/assets/score_images/King_WA_S_Score.png": "ccab16cae487641b2c45d7e1019874cb",
"assets/assets/score_images/Kitsap_WA_AC_Score.png": "b261ae554ab88038e74f20788ab34858",
"assets/assets/score_images/Kitsap_WA_E_Score.png": "f331cd708f090667883f8da924123359",
"assets/assets/score_images/Kitsap_WA_H_Score.png": "8107aeb422e9641ab5314d50cfb4590b",
"assets/assets/score_images/Kitsap_WA_MHRI_Score.png": "cefb029d282cf8b3c2ac8fa06d7ecad1",
"assets/assets/score_images/Kitsap_WA_S_Score.png": "4662137bd8b668b33b0217d9ca3dc14a",
"assets/assets/score_images/Lane_OR_AC_Score.png": "dfefadfa053c2d530cddee82005a824f",
"assets/assets/score_images/Lane_OR_E_Score.png": "c29fa13660ebd5631ccb9ad9be104718",
"assets/assets/score_images/Lane_OR_H_Score.png": "af43b73fdd2e473340cfb72ab1f044f8",
"assets/assets/score_images/Lane_OR_MHRI_Score.png": "233eebffb78074394bed60ea408e99a4",
"assets/assets/score_images/Lane_OR_S_Score.png": "a77fd6eb60cb16f28d0e791b18338dd5",
"assets/assets/score_images/Lewis_WA_AC_Score.png": "feede5e8367d86f277dd6daee149000e",
"assets/assets/score_images/Lewis_WA_E_Score.png": "e9044a00c0a127cc624ee7eba24d90d4",
"assets/assets/score_images/Lewis_WA_H_Score.png": "af0cb713428d8e4a260003419ada68a1",
"assets/assets/score_images/Lewis_WA_MHRI_Score.png": "85f4fd957d0ff9904f3b29c4d8e7b56f",
"assets/assets/score_images/Lewis_WA_S_Score.png": "bb34be19bbcdb79294d2a540109df21a",
"assets/assets/score_images/Lincoln_OR_AC_Score.png": "dda8e61272c6d3055b0d46c875a79211",
"assets/assets/score_images/Lincoln_OR_E_Score.png": "966facc7f810da7882af7cb2ddc840a1",
"assets/assets/score_images/Lincoln_OR_H_Score.png": "3e6e08ed847cb8b8b595a958f3b145e4",
"assets/assets/score_images/Lincoln_OR_MHRI_Score.png": "bab531e366e71214f860ad4577063637",
"assets/assets/score_images/Lincoln_OR_S_Score.png": "01f69efbf60e73e50cc64a4069ef187f",
"assets/assets/score_images/Los_Angeles_CA_AC_Score.png": "b4ed3a52f9026bfd2dec83758d28e187",
"assets/assets/score_images/Los_Angeles_CA_E_Score.png": "fab1fcdbd677ea2d1ffa2d24c034d6f9",
"assets/assets/score_images/Los_Angeles_CA_H_Score.png": "824ce101c5475241655c3614051f453e",
"assets/assets/score_images/Los_Angeles_CA_MHRI_Score.png": "6aea896ac899a66d82c15f57f85a8cdc",
"assets/assets/score_images/Los_Angeles_CA_S_Score.png": "006911cfc2f0aa57475b8f6491115d1f",
"assets/assets/score_images/Marin_CA_AC_Score.png": "e6571cd7cfea57b18fd89d3527d5e95a",
"assets/assets/score_images/Marin_CA_E_Score.png": "a369f86a1a0543723e040c64303afdf5",
"assets/assets/score_images/Marin_CA_H_Score.png": "4e1ec6bbf7c64dc35fd382f25fef6b21",
"assets/assets/score_images/Marin_CA_MHRI_Score.png": "60fd91c7d8f83a69889b5aa25906c52a",
"assets/assets/score_images/Marin_CA_S_Score.png": "3ea4cf64b2e9befb55bea77ade4cb231",
"assets/assets/score_images/Mason_WA_AC_Score.png": "10e11558d13247635c0c5a92f8341c06",
"assets/assets/score_images/Mason_WA_E_Score.png": "b1cc82c40882096302151f56982548ba",
"assets/assets/score_images/Mason_WA_H_Score.png": "072d6eb4511869726410812d331c7c71",
"assets/assets/score_images/Mason_WA_MHRI_Score.png": "ee4187d35f831350ca9ab537dbc47374",
"assets/assets/score_images/Mason_WA_S_Score.png": "23e56c31095e98172020bce3ebdad8cf",
"assets/assets/score_images/Mendocino_CA_AC_Score.png": "dc312513f7929072bb8753740ef26388",
"assets/assets/score_images/Mendocino_CA_E_Score.png": "7fc16b9e818a103c57e9a4a226178e91",
"assets/assets/score_images/Mendocino_CA_H_Score.png": "53aba3ffb4efa51e0d53b1559b4a2d74",
"assets/assets/score_images/Mendocino_CA_MHRI_Score.png": "01899a68f111a669eb8378bbb837669e",
"assets/assets/score_images/Mendocino_CA_S_Score.png": "1bdbfbf9c658f69a0af96a6f04ed1704",
"assets/assets/score_images/Monterey_CA_AC_Score.png": "c66d28af7db813e272bfbbf5193eb875",
"assets/assets/score_images/Monterey_CA_E_Score.png": "abc97cd9bf3dcc8d35b8527c3206be1b",
"assets/assets/score_images/Monterey_CA_H_Score.png": "8ea88cecfff61f3f9f7d72696f164cfd",
"assets/assets/score_images/Monterey_CA_MHRI_Score.png": "72a00987279a80d0b9856f32f939a5bf",
"assets/assets/score_images/Monterey_CA_S_Score.png": "20e8c2811cc13744a21761c1e1cc6d74",
"assets/assets/score_images/Multnomah_OR_AC_Score.png": "e70ee23b0e6afce0eaa516ec95593322",
"assets/assets/score_images/Multnomah_OR_E_Score.png": "b5f051b81512f054e533504d18426b89",
"assets/assets/score_images/Multnomah_OR_H_Score.png": "7e790c4eb33df58a5655fd091de8426f",
"assets/assets/score_images/Multnomah_OR_MHRI_Score.png": "a9a57725631df4c6a1b51c459224a83a",
"assets/assets/score_images/Multnomah_OR_S_Score.png": "4003814f056d235c22675458ca285175",
"assets/assets/score_images/Napa_CA_AC_Score.png": "985bacfe4381edf83ee1c7fb797f4a80",
"assets/assets/score_images/Napa_CA_E_Score.png": "9effb223b186112845bd0fcd38dcb76b",
"assets/assets/score_images/Napa_CA_H_Score.png": "2f3bd4d2ab63d07b2f35266be4c4ab8d",
"assets/assets/score_images/Napa_CA_MHRI_Score.png": "8db428c0009675a155a9246b99d12bc4",
"assets/assets/score_images/Napa_CA_S_Score.png": "d677e0af0a0acc9b5db38a54d8ee1e2e",
"assets/assets/score_images/Orange_CA_AC_Score.png": "7db9be5a743c685b4761d9e927716e1a",
"assets/assets/score_images/Orange_CA_E_Score.png": "e7de9e3b7d83a9ff8caeeeefae39037f",
"assets/assets/score_images/Orange_CA_H_Score.png": "5817535aad4bca48916595d124b321d3",
"assets/assets/score_images/Orange_CA_MHRI_Score.png": "e54402311a53691ad3b458687bf2dca2",
"assets/assets/score_images/Orange_CA_S_Score.png": "8ad5caa8b258472a231042935f3fee6d",
"assets/assets/score_images/Pacific_WA_AC_Score.png": "7e24535fb8e7d92b931127b39552b875",
"assets/assets/score_images/Pacific_WA_E_Score.png": "4fef45c8751901c61a4cd9dcf5e9d90f",
"assets/assets/score_images/Pacific_WA_H_Score.png": "84686eeb18b8c989c44133aea3f2cf2f",
"assets/assets/score_images/Pacific_WA_MHRI_Score.png": "252eda7f379011169a095bd253b82e84",
"assets/assets/score_images/Pacific_WA_S_Score.png": "fef31d62f89944394df600732d1215e2",
"assets/assets/score_images/Pierce_WA_AC_Score.png": "44e66e410f02c912211cb9b8b9fd353a",
"assets/assets/score_images/Pierce_WA_E_Score.png": "df168d93a3f1542e5f0d2e623f2ad0ee",
"assets/assets/score_images/Pierce_WA_H_Score.png": "6878f1a161d5c74f7ce43105a68a361f",
"assets/assets/score_images/Pierce_WA_MHRI_Score.png": "fc60364d1bb0c99bdd299a1c40d0a0d5",
"assets/assets/score_images/Pierce_WA_S_Score.png": "d6bb5a548357bdf2a994872ba32133d9",
"assets/assets/score_images/Riverside_CA_AC_Score.png": "5681c9fc38a1f4a2a33b764fc4dd8ad4",
"assets/assets/score_images/Riverside_CA_E_Score.png": "01d07dbf51e39eb379e08625596e7b74",
"assets/assets/score_images/Riverside_CA_H_Score.png": "449866b813f4da33fa1d4d740de89eda",
"assets/assets/score_images/Riverside_CA_MHRI_Score.png": "2425d09f27009b203acf01bf2832c040",
"assets/assets/score_images/Riverside_CA_S_Score.png": "733b509c05b5b133bad75aa78a56d821",
"assets/assets/score_images/Sacramento_CA_AC_Score.png": "3f607e7a029dd58f7419cf4e88dfc544",
"assets/assets/score_images/Sacramento_CA_E_Score.png": "88f1f82d57325f5dc99e036a78e8fc1d",
"assets/assets/score_images/Sacramento_CA_H_Score.png": "7abd157f0fedd8c76bf8635bb87f5f4b",
"assets/assets/score_images/Sacramento_CA_MHRI_Score.png": "c3f81072e3bfeb6850a0bef8ba88e490",
"assets/assets/score_images/Sacramento_CA_S_Score.png": "b41c224776cfa99589dc38a3df0e13e2",
"assets/assets/score_images/Santa_Barbara_CA_AC_Score.png": "a199dddcc144cc9574679cb3b0e0f361",
"assets/assets/score_images/Santa_Barbara_CA_E_Score.png": "95398f05ca559df01edf3c109df3ed49",
"assets/assets/score_images/Santa_Barbara_CA_H_Score.png": "17950bd5e4e392af2950f9fcf5997498",
"assets/assets/score_images/Santa_Barbara_CA_MHRI_Score.png": "aae7eb19db7627994123bd38f89731a4",
"assets/assets/score_images/Santa_Barbara_CA_S_Score.png": "f40f13afa88281fe6caf0ee2646f9982",
"assets/assets/score_images/Santa_Clara_CA_AC_Score.png": "433bbc2d770617334c55fd7ea796be89",
"assets/assets/score_images/Santa_Clara_CA_E_Score.png": "87cf01416a0b320d6f3d12d04a355758",
"assets/assets/score_images/Santa_Clara_CA_H_Score.png": "3fdf2c617b010be4f2ecd33785faa83b",
"assets/assets/score_images/Santa_Clara_CA_MHRI_Score.png": "fd4e50bcae9ab5d5cab5702fcaff5627",
"assets/assets/score_images/Santa_Clara_CA_S_Score.png": "f8e42f9b0692c2779f6387c04c67728a",
"assets/assets/score_images/Santa_Cruz_CA_AC_Score.png": "0a42313add900be75e5f127ea59852c1",
"assets/assets/score_images/Santa_Cruz_CA_E_Score.png": "d943bd9eb75bb271137cca3b4c3feb9a",
"assets/assets/score_images/Santa_Cruz_CA_H_Score.png": "7e49fbba7a9b18bc50fab0c7fbbac6c1",
"assets/assets/score_images/Santa_Cruz_CA_MHRI_Score.png": "203a3a68227a9bba26ec4ab7be57f0fe",
"assets/assets/score_images/Santa_Cruz_CA_S_Score.png": "2791753f92b57bcc9b516544af02ee21",
"assets/assets/score_images/San_Benito_CA_AC_Score.png": "66a41ba24316f4ef36dfa4a8072e37fc",
"assets/assets/score_images/San_Benito_CA_E_Score.png": "26628ff5ff4067c6d454a64601fe488b",
"assets/assets/score_images/San_Benito_CA_H_Score.png": "e9bcabf63d72b226e89060830795556c",
"assets/assets/score_images/San_Benito_CA_MHRI_Score.png": "443af0390c573cbce1a070396b5ef61d",
"assets/assets/score_images/San_Benito_CA_S_Score.png": "a46cbe1ea2517e9ea4060d07623d957e",
"assets/assets/score_images/San_Bernardino_CA_AC_Score.png": "ed929f158b13a979a785fe1d9b063ade",
"assets/assets/score_images/San_Bernardino_CA_E_Score.png": "bce24e7cc0a0de18e4c51d41920ea0a5",
"assets/assets/score_images/San_Bernardino_CA_H_Score.png": "c4b815a40a38b8d19001288e28cb426b",
"assets/assets/score_images/San_Bernardino_CA_MHRI_Score.png": "99692fc9f5ef6045d4313fc610239ef5",
"assets/assets/score_images/San_Bernardino_CA_S_Score.png": "9563b1c216cd3ef43f9bc6b5e59b079f",
"assets/assets/score_images/San_Diego_CA_AC_Score.png": "88f9d268153a1587da692ad0c20e3408",
"assets/assets/score_images/San_Diego_CA_E_Score.png": "dfbb13bbcc72671423e4e0b56f131245",
"assets/assets/score_images/San_Diego_CA_H_Score.png": "7f68b3c1922a78ac1b10ed9f0c3df4bd",
"assets/assets/score_images/San_Diego_CA_MHRI_Score.png": "094f0116636006f212329d5800b67fca",
"assets/assets/score_images/San_Diego_CA_S_Score.png": "bf15e2dd325962b4929bc6138b843253",
"assets/assets/score_images/San_Francisco_CA_AC_Score.png": "35b7aabb74e55721d37ee925ce76f2c7",
"assets/assets/score_images/San_Francisco_CA_E_Score.png": "ba484761472a8a7c9dc05546db5d9b2e",
"assets/assets/score_images/San_Francisco_CA_H_Score.png": "cc3ca721c8e8fb9706805f35eb8a4cde",
"assets/assets/score_images/San_Francisco_CA_MHRI_Score.png": "608f7ba4311adcb39b89f81e8cb37d12",
"assets/assets/score_images/San_Francisco_CA_S_Score.png": "6467534ea24f2ee015139fc3d134fbbc",
"assets/assets/score_images/San_Joaquin_CA_AC_Score.png": "1c3065560819fe71ba6ddf59bea69b9f",
"assets/assets/score_images/San_Joaquin_CA_E_Score.png": "688bd4cd4e6ce9ed5b44f600294a2503",
"assets/assets/score_images/San_Joaquin_CA_H_Score.png": "91215ed28e22e833664bb93e92451717",
"assets/assets/score_images/San_Joaquin_CA_MHRI_Score.png": "e137b6e8a2d1d1f6009b19d1f2bfc771",
"assets/assets/score_images/San_Joaquin_CA_S_Score.png": "9205bd6a9157f23210cd60dd6a3fc59a",
"assets/assets/score_images/San_Juan_WA_AC_Score.png": "30943f62d45994b4b1ef6f42f2f60872",
"assets/assets/score_images/San_Juan_WA_E_Score.png": "b4ecfef173ed124ddcc46c98f8e57083",
"assets/assets/score_images/San_Juan_WA_H_Score.png": "875eb36d0aa837d3986d6c9dbdfcfd8e",
"assets/assets/score_images/San_Juan_WA_MHRI_Score.png": "ae30387c33afae919611040a50d8920b",
"assets/assets/score_images/San_Juan_WA_S_Score.png": "3f6a4c8bdce8014a79110a8b69d3ec03",
"assets/assets/score_images/San_Luis_Obispo_CA_AC_Score.png": "00f318748a984409313a175a2da1423f",
"assets/assets/score_images/San_Luis_Obispo_CA_E_Score.png": "95381d2230868892651ea3a49bbcd92a",
"assets/assets/score_images/San_Luis_Obispo_CA_H_Score.png": "3a442d37ed83dde4d9c72717399ea03a",
"assets/assets/score_images/San_Luis_Obispo_CA_MHRI_Score.png": "8d6963726a177860fc68e507e7c9229f",
"assets/assets/score_images/San_Luis_Obispo_CA_S_Score.png": "48fdac7868215ff70c4d7bf39628cd79",
"assets/assets/score_images/San_Mateo_CA_AC_Score.png": "4016026a73995207d2b002f0a919b0c8",
"assets/assets/score_images/San_Mateo_CA_E_Score.png": "fe3f5c1db6227c103362ca5810e2fac1",
"assets/assets/score_images/San_Mateo_CA_H_Score.png": "d5088106d2edb7ea115b7b4924071e90",
"assets/assets/score_images/San_Mateo_CA_MHRI_Score.png": "ad695fb687949ea67023816cf71fadb7",
"assets/assets/score_images/San_Mateo_CA_S_Score.png": "94c55571265de49f400a049136c1cfa4",
"assets/assets/score_images/Siskiyou_CA_AC_Score.png": "ce45c7074752268ed8dd5aebc1699601",
"assets/assets/score_images/Siskiyou_CA_E_Score.png": "ba411e8f3b728caef258bf8663cc104a",
"assets/assets/score_images/Siskiyou_CA_H_Score.png": "95dd8724a945ac6f2f94760056274bd3",
"assets/assets/score_images/Siskiyou_CA_MHRI_Score.png": "f95d4c61ab4c756edcbf9305c75c84ea",
"assets/assets/score_images/Siskiyou_CA_S_Score.png": "fb78c2fb1ec2270f6ba40df8d2bc9004",
"assets/assets/score_images/Skagit_WA_AC_Score.png": "c5912733f0ee2b73225b60292953e122",
"assets/assets/score_images/Skagit_WA_E_Score.png": "8b557a0aa960ef68a78963e7cf0f7144",
"assets/assets/score_images/Skagit_WA_H_Score.png": "9d0dd1a29c755503e88c314e048e958d",
"assets/assets/score_images/Skagit_WA_MHRI_Score.png": "34480cf0ec4ad1465575985c424d7b18",
"assets/assets/score_images/Skagit_WA_S_Score.png": "f9739ac43defc0da05d1fe18a77e8e3d",
"assets/assets/score_images/Skamania_WA_AC_Score.png": "6654f3b0f75e737d5426536b8860a306",
"assets/assets/score_images/Skamania_WA_E_Score.png": "2767a034efb183c82f0870845b88b4bd",
"assets/assets/score_images/Skamania_WA_H_Score.png": "74516e1cd17dedc4530db86a8f36be80",
"assets/assets/score_images/Skamania_WA_MHRI_Score.png": "9779086f3b357560ea10aa67f91794a4",
"assets/assets/score_images/Skamania_WA_S_Score.png": "a005d39ffb1fd014969dda9688dfebed",
"assets/assets/score_images/Snohomish_WA_AC_Score.png": "cdadcc7c8028eaf2c4eacd40be7966a1",
"assets/assets/score_images/Snohomish_WA_E_Score.png": "9e61ede6767fd37143e70b9c78fd5fe6",
"assets/assets/score_images/Snohomish_WA_H_Score.png": "90b001f9a2d6170c106a8b0933ddf955",
"assets/assets/score_images/Snohomish_WA_MHRI_Score.png": "d1110c636cde4f8ca61ea33af51fce5c",
"assets/assets/score_images/Snohomish_WA_S_Score.png": "c0ab83bf2b93adf199ed7a7b077730dd",
"assets/assets/score_images/Solano_CA_AC_Score.png": "39c6a00d49cdffe1bf26a98a48a77b97",
"assets/assets/score_images/Solano_CA_E_Score.png": "b11e558d3708026063b5cb7ea19150a5",
"assets/assets/score_images/Solano_CA_H_Score.png": "0a1a8c84087a1fc235c7ef17d697ebee",
"assets/assets/score_images/Solano_CA_MHRI_Score.png": "f687e6a794246420973d60e376db7f1a",
"assets/assets/score_images/Solano_CA_S_Score.png": "6cd5cb0e7bf17576bd3221a86533f1c9",
"assets/assets/score_images/Sonoma_CA_AC_Score.png": "d0ecd7117cca06fbc82a755d49eca5e9",
"assets/assets/score_images/Sonoma_CA_E_Score.png": "56c08410bdd43e7b1a24ce5251f89ed8",
"assets/assets/score_images/Sonoma_CA_H_Score.png": "1bc6fb84482bad9eee8697aa04a331df",
"assets/assets/score_images/Sonoma_CA_MHRI_Score.png": "391c675520cd98583e20f5fe45b86ebe",
"assets/assets/score_images/Sonoma_CA_S_Score.png": "23173da85b920f901bbe57c6bd65461a",
"assets/assets/score_images/Sutter_CA_AC_Score.png": "eae51c8d8fc946cf40b64167ddd0da9e",
"assets/assets/score_images/Sutter_CA_E_Score.png": "a228960d2e8dc0a6be986773ab0456ec",
"assets/assets/score_images/Sutter_CA_H_Score.png": "662a6bee52aa5ba8471ad76ba96c4007",
"assets/assets/score_images/Sutter_CA_MHRI_Score.png": "9785fcaedbcfb0f609a34bde8f2442d7",
"assets/assets/score_images/Sutter_CA_S_Score.png": "e024af37f483ac543846587ea56e14fe",
"assets/assets/score_images/Thurston_WA_AC_Score.png": "256fe75566d05ad93862e4b80c7f5102",
"assets/assets/score_images/Thurston_WA_E_Score.png": "59705b070f1fe416d9abed092c18a5a0",
"assets/assets/score_images/Thurston_WA_H_Score.png": "f4e02f5f582d8e0db31d35a00789b038",
"assets/assets/score_images/Thurston_WA_MHRI_Score.png": "768db2fc48155b574cb6de78fd7b710e",
"assets/assets/score_images/Thurston_WA_S_Score.png": "b8551211e00d02996217c849a6dc2392",
"assets/assets/score_images/Tillamook_OR_AC_Score.png": "a949ef2cbe3b62b5a706a1bb201591c3",
"assets/assets/score_images/Tillamook_OR_E_Score.png": "f6ddfa43dcfe223cf1f4d0af8d889508",
"assets/assets/score_images/Tillamook_OR_H_Score.png": "d76624f74ded36f85c766cf1c5566807",
"assets/assets/score_images/Tillamook_OR_MHRI_Score.png": "0e2c1dfa393efdbacd5db1aed8ab5ce8",
"assets/assets/score_images/Tillamook_OR_S_Score.png": "f4cf9076f3b6cbe3169cdaf17cd2e584",
"assets/assets/score_images/Trinity_CA_AC_Score.png": "de70e85fef99e8205bb65fc698be0aa5",
"assets/assets/score_images/Trinity_CA_E_Score.png": "f1ec60e417106d517d903de8edd07870",
"assets/assets/score_images/Trinity_CA_H_Score.png": "8459a7a7e1d8d6890f6b6dfb6ad9fe43",
"assets/assets/score_images/Trinity_CA_MHRI_Score.png": "153d9b0f6bc5e08906444e07c5b4feec",
"assets/assets/score_images/Trinity_CA_S_Score.png": "546665a81fda986465dd95276ae8f86f",
"assets/assets/score_images/Ventura_CA_AC_Score.png": "1809130737d2d5a493616f50246e7aa8",
"assets/assets/score_images/Ventura_CA_E_Score.png": "28f41f8b1908c0182b1f004808b5b137",
"assets/assets/score_images/Ventura_CA_H_Score.png": "736d2c377a050aba936fa7f09decff11",
"assets/assets/score_images/Ventura_CA_MHRI_Score.png": "8eedea650ed718c9b670041704f8741e",
"assets/assets/score_images/Ventura_CA_S_Score.png": "9af86b805469386cc0b5e973fe262454",
"assets/assets/score_images/Wahkiakum_WA_AC_Score.png": "8305c4bcb450442fdeb9854a3935ee89",
"assets/assets/score_images/Wahkiakum_WA_E_Score.png": "36610ce78bc76247b5d474b7f7c157a3",
"assets/assets/score_images/Wahkiakum_WA_H_Score.png": "1ecc510d7542009b480631b3eaad3986",
"assets/assets/score_images/Wahkiakum_WA_MHRI_Score.png": "3f3d5c162da993c44fa20abe8393a85e",
"assets/assets/score_images/Wahkiakum_WA_S_Score.png": "a459ccbaa19f839045a1e8a92753dcc9",
"assets/assets/score_images/Whatcom_WA_AC_Score.png": "d41d169de06f597776a265c1cbf4806d",
"assets/assets/score_images/Whatcom_WA_E_Score.png": "266f4eaae40fc499295d5d67137041d7",
"assets/assets/score_images/Whatcom_WA_H_Score.png": "99c54ac4df31f6c8f779ce37d3edc46f",
"assets/assets/score_images/Whatcom_WA_MHRI_Score.png": "3725afd2cc56fe7609be07cabb717464",
"assets/assets/score_images/Whatcom_WA_S_Score.png": "e5276e26a7ec0194806d0158e1591a4d",
"assets/assets/score_images/Yolo_CA_AC_Score.png": "96ed53303d0d8901cbe1a318607fc9b6",
"assets/assets/score_images/Yolo_CA_E_Score.png": "15537c3728451ec43954549fc24647c8",
"assets/assets/score_images/Yolo_CA_H_Score.png": "4f1a78bae553df03fd39fdc7495f166b",
"assets/assets/score_images/Yolo_CA_MHRI_Score.png": "653cc689e605e1e1f1be1ffcfdf4592a",
"assets/assets/score_images/Yolo_CA_S_Score.png": "d241f4e94f8c5449e623c5d47db01609",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "7efd68c765b8f8701e62cef7b524b8c2",
"assets/NOTICES": "7e17cc0596d5c11cd98a90345920a3c9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "83d45452aeafb98987a38f4ebd560171",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "ec41fb3c238aa78e4d5a2f9231dc9d6d",
"/": "ec41fb3c238aa78e4d5a2f9231dc9d6d",
"main.dart.js": "ca93a814be04cb728096b48037c04233",
"manifest.json": "b146fe6c8a18a0bd243a7a7a57354d62",
"version.json": "99f316cb6569873506ecd3d310a04a29"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
