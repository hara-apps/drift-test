import{o as He,J as Te,t as Ne,x as Se,f as B,b as K,K as Le,c as Ie,u as Be,O as Ve,C as ae,X as Ue,Y as Me,V as ie,T as qe,w as $e,Z as je,_ as ve,$ as Je,a0 as Pe,a1 as Xe,q as _e,M as Qe,j as Oe,k as re,a2 as Ye,a3 as Ze,a4 as ea}from"./index-CPb2w90L.js";import{aS as te,aE as V}from"./operator-C2Gk_cB3.js";const aa="drift.matlib/0",ta="Библиотека материалов станции (ТЗ 29.11, docs/MATKIT.md, docs/MATERIALS.md). В файле комнаты - только имя или псевдоним. Поменял здесь - поменялось во всех комнатах.",oa={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"composite_layered",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},na={thermal_paint:{class:"paint",set:"paint",tint:!0,color:"#8a877f",contrast:.24,ao:.3,rough:[.55,.75],metal:0,normal:.3,wear:{edge:.35,corner:.3,touch:.4,under:"aluminium"},core:"steel",variants:{sun:{color:"#959185"},shade:{color:"#838580"}}},mli_gold:{class:"metal",set:"mli_gold",tint:!0,color:"#c9a25a",rough:[.18,.4],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},mli_silver:{class:"metal",set:"mli_silver",tint:!0,color:"#c8ccd0",rough:[.15,.35],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},anodized_panel:{class:"metal",set:"alu",tint:!0,color:"#3c434b",rough:[.35,.5],metal:.8,normal:.4,wear:{edge:.4,corner:.3},core:"steel",variants:{light:{color:"#a7aeb6"}}},radiator_panel:{class:"paint",set:"alu",tint:!0,color:"#e3e4e0",contrast:.06,ao:.1,rough:[.3,.45],metal:0,normal:.3,wear:{edge:.25,under:"aluminium"},core:"steel"},solar_cell:{class:"metal",set:"solar",color:"#2b3e66",rough:[.08,.2],metal:.6,normal:.5,core:"solid"},truss_tube:{class:"paint",set:"paint",tint:!0,color:"#c9cbc6",contrast:.1,ao:.2,rough:[.5,.65],metal:0,normal:.15,wear:{edge:.55,corner:.4,touch:.5,under:"steel_bare"},core:"steel"},cable_braid:{class:"plain",set:"fabric",tint:!0,color:"#3a3b3e",rough:[.7,.85],metal:0,normal:.8,wear:{floor:.2},core:"copper"},glass_port:{class:"glass",color:"#6f8aa0",rough:[.02,.06],metal:0,core:"solid"},paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c3c6bf",contrast:.12,ao:.2,rough:[.6,.66],metal:0,normal:.15,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"primer"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#8e928d"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#579294",brand:"#84CBCD",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},primer:{class:"metal",set:"steel",tint:!0,color:"#8b9095",contrast:.3,rough:[.55,.7],metal:.25,normal:.4,wear:{corner:.4},core:"steel"},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.72,.86],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},composite_layered:{class:"plain",set:"plastic",tint:!0,color:"#7d817c",contrast:.35,rough:[.78,.9],metal:0,normal:.5,wear:{edge:.4,touch:.35},core:"fibre"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},ra={warm_living:{tint:[1.05,1,.93],env:.6,emerg:.12,note:"жилой отсек: тёплый, аварийные огни тлеют"},cold_service:{tint:[.95,1,1.06],env:.55,emerg:.12,note:"служебный: холодный"},emergency_red:{tint:[1.18,.82,.78],env:.55,emerg:1,note:"авария: красный свет в полную силу"}},sa={hab_v1:"warm_living",hold_v1:"cold_service",shaft_v1:"cold_service"},ia={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},fibre:{color:"#8e9187",rough:.9,metal:0,pattern:"grain"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},W={schema:aa,note:ta,aliases:oa,materials:na,moods:ra,kitMood:sa,cores:ia},ca=JSON.parse('{"paint":{"source":"https://ambientcg.com/view?id=Paint004","license":"CC0-1.0","credit":"ambientCG (Paint004), CC0","from":"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.7216,"files":[{"path":"mat/paint_512_c.webp","size":512,"kind":"c","bytes":1954,"sha256":"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{"path":"mat/paint_512_n.webp","size":512,"kind":"n","bytes":51638,"sha256":"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{"path":"mat/paint_512_orm.webp","size":512,"kind":"orm","bytes":79328,"sha256":"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{"path":"mat/paint_1024_c.webp","size":1024,"kind":"c","bytes":6134,"sha256":"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{"path":"mat/paint_1024_n.webp","size":1024,"kind":"n","bytes":244270,"sha256":"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{"path":"mat/paint_1024_orm.webp","size":1024,"kind":"orm","bytes":291056,"sha256":"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},"steel":{"source":"https://ambientcg.com/view?id=Metal009","license":"CC0-1.0","credit":"ambientCG (Metal009), CC0","from":"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2976,"files":[{"path":"mat/steel_512_c.webp","size":512,"kind":"c","bytes":15272,"sha256":"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{"path":"mat/steel_512_n.webp","size":512,"kind":"n","bytes":3058,"sha256":"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{"path":"mat/steel_512_orm.webp","size":512,"kind":"orm","bytes":32378,"sha256":"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{"path":"mat/steel_1024_c.webp","size":1024,"kind":"c","bytes":54110,"sha256":"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{"path":"mat/steel_1024_n.webp","size":1024,"kind":"n","bytes":52266,"sha256":"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{"path":"mat/steel_1024_orm.webp","size":1024,"kind":"orm","bytes":116954,"sha256":"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},"tread":{"source":"https://ambientcg.com/view?id=DiamondPlate001","license":"CC0-1.0","credit":"ambientCG (DiamondPlate001), CC0","from":"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2064,"files":[{"path":"mat/tread_512_c.webp","size":512,"kind":"c","bytes":24566,"sha256":"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{"path":"mat/tread_512_n.webp","size":512,"kind":"n","bytes":60100,"sha256":"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{"path":"mat/tread_512_orm.webp","size":512,"kind":"orm","bytes":104578,"sha256":"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{"path":"mat/tread_1024_c.webp","size":1024,"kind":"c","bytes":72022,"sha256":"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{"path":"mat/tread_1024_n.webp","size":1024,"kind":"n","bytes":276818,"sha256":"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{"path":"mat/tread_1024_orm.webp","size":1024,"kind":"orm","bytes":316304,"sha256":"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},"alu":{"source":"https://ambientcg.com/view?id=Metal032","license":"CC0-1.0","credit":"ambientCG (Metal032), CC0","from":"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2424,"files":[{"path":"mat/alu_512_c.webp","size":512,"kind":"c","bytes":1754,"sha256":"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{"path":"mat/alu_512_n.webp","size":512,"kind":"n","bytes":548,"sha256":"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{"path":"mat/alu_512_orm.webp","size":512,"kind":"orm","bytes":2542,"sha256":"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{"path":"mat/alu_1024_c.webp","size":1024,"kind":"c","bytes":15470,"sha256":"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{"path":"mat/alu_1024_n.webp","size":1024,"kind":"n","bytes":1948,"sha256":"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{"path":"mat/alu_1024_orm.webp","size":1024,"kind":"orm","bytes":11818,"sha256":"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},"plastic":{"source":"https://ambientcg.com/view?id=Plastic010","license":"CC0-1.0","credit":"ambientCG (Plastic010), CC0","from":"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.3813,"files":[{"path":"mat/plastic_512_c.webp","size":512,"kind":"c","bytes":716,"sha256":"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{"path":"mat/plastic_512_n.webp","size":512,"kind":"n","bytes":720,"sha256":"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{"path":"mat/plastic_512_orm.webp","size":512,"kind":"orm","bytes":20420,"sha256":"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{"path":"mat/plastic_1024_c.webp","size":1024,"kind":"c","bytes":2572,"sha256":"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{"path":"mat/plastic_1024_n.webp","size":1024,"kind":"n","bytes":4656,"sha256":"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{"path":"mat/plastic_1024_orm.webp","size":1024,"kind":"orm","bytes":88034,"sha256":"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},"fabric":{"source":"https://ambientcg.com/view?id=Fabric045","license":"CC0-1.0","credit":"ambientCG (Fabric045), CC0","from":"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.6,"mean":0.5477,"files":[{"path":"mat/fabric_512_c.webp","size":512,"kind":"c","bytes":77034,"sha256":"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{"path":"mat/fabric_512_n.webp","size":512,"kind":"n","bytes":156840,"sha256":"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{"path":"mat/fabric_512_orm.webp","size":512,"kind":"orm","bytes":51314,"sha256":"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{"path":"mat/fabric_1024_c.webp","size":1024,"kind":"c","bytes":305958,"sha256":"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{"path":"mat/fabric_1024_n.webp","size":1024,"kind":"n","bytes":648394,"sha256":"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{"path":"mat/fabric_1024_orm.webp","size":1024,"kind":"orm","bytes":186704,"sha256":"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},"wood":{"source":"https://ambientcg.com/view?id=Wood049","license":"CC0-1.0","credit":"ambientCG (Wood049), CC0","from":"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1.2,"mean":0.1375,"files":[{"path":"mat/wood_512_c.webp","size":512,"kind":"c","bytes":37248,"sha256":"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{"path":"mat/wood_512_n.webp","size":512,"kind":"n","bytes":52082,"sha256":"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{"path":"mat/wood_512_orm.webp","size":512,"kind":"orm","bytes":58066,"sha256":"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{"path":"mat/wood_1024_c.webp","size":1024,"kind":"c","bytes":128480,"sha256":"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{"path":"mat/wood_1024_n.webp","size":1024,"kind":"n","bytes":245894,"sha256":"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{"path":"mat/wood_1024_orm.webp","size":1024,"kind":"orm","bytes":315146,"sha256":"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},"rubber":{"source":"https://ambientcg.com/view?id=Rubber004","license":"CC0-1.0","credit":"ambientCG (Rubber004), CC0","from":"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.0248,"files":[{"path":"mat/rubber_512_c.webp","size":512,"kind":"c","bytes":51756,"sha256":"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{"path":"mat/rubber_512_n.webp","size":512,"kind":"n","bytes":106114,"sha256":"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{"path":"mat/rubber_512_orm.webp","size":512,"kind":"orm","bytes":54540,"sha256":"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{"path":"mat/rubber_1024_c.webp","size":1024,"kind":"c","bytes":217106,"sha256":"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{"path":"mat/rubber_1024_n.webp","size":1024,"kind":"n","bytes":565042,"sha256":"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{"path":"mat/rubber_1024_orm.webp","size":1024,"kind":"orm","bytes":366618,"sha256":"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]},"mli_gold":{"source":"https://ambientcg.com/view?id=Foil002","license":"CC0-1.0","credit":"ambientCG (Foil002), CC0","from":"Foil002 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.6955,"files":[{"path":"mat/mli_gold_512_c.webp","size":512,"kind":"c","bytes":718,"sha256":"9b87acb6a3d27693e69eb9b78fbfcc63beb2d94035f14b38abd4530d97cfc0a9"},{"path":"mat/mli_gold_512_n.webp","size":512,"kind":"n","bytes":126508,"sha256":"71c630e41c6881bf6591cb4e636f2c0a574e8ed71a58d4e701dbbb92db80201c"},{"path":"mat/mli_gold_512_orm.webp","size":512,"kind":"orm","bytes":13196,"sha256":"42a30d506a6f8886c1a44b479a0a45921971a686057b339db055346d72748dde"},{"path":"mat/mli_gold_1024_c.webp","size":1024,"kind":"c","bytes":3778,"sha256":"b750b8005934b65a4476cea8c1cd5bae54dcbb0bb38eef901bda9bae427ac11b"},{"path":"mat/mli_gold_1024_n.webp","size":1024,"kind":"n","bytes":442852,"sha256":"2f7aab47dbdde2f933bb8f7f215fe6285677dbfb5377376be38a9e615bacbdd6"},{"path":"mat/mli_gold_1024_orm.webp","size":1024,"kind":"orm","bytes":52352,"sha256":"6b4a54b89f15bdc2b2f116e3b59c6284c420aa3076ad99df58a20931ab5b05aa"}]},"mli_silver":{"source":"https://ambientcg.com/view?id=Foil003","license":"CC0-1.0","credit":"ambientCG (Foil003), CC0","from":"Foil003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.2141,"files":[{"path":"mat/mli_silver_512_c.webp","size":512,"kind":"c","bytes":1682,"sha256":"a5ce04515eb5dcc822f97ed4498c3f4653b4187415266f25b6f0c56e5f479cf6"},{"path":"mat/mli_silver_512_n.webp","size":512,"kind":"n","bytes":73934,"sha256":"0500578168f69e562cf769eb187267defdf2f6408e5c7a0456c3c617a5e29f14"},{"path":"mat/mli_silver_512_orm.webp","size":512,"kind":"orm","bytes":4550,"sha256":"7479769b782f269e4e1b77d64697d9a7a272631b9b18b4adf196d6ac4c82b22a"},{"path":"mat/mli_silver_1024_c.webp","size":1024,"kind":"c","bytes":12828,"sha256":"d341ee0ddd022a871845638b1316d149c1363a0c2709746252467407b7c7aeb6"},{"path":"mat/mli_silver_1024_n.webp","size":1024,"kind":"n","bytes":260462,"sha256":"021c4f389644a1b55d704016ffb4f2148608d11da2ab5e0cbd2cfd342e1f55cc"},{"path":"mat/mli_silver_1024_orm.webp","size":1024,"kind":"orm","bytes":23644,"sha256":"0334810717f52d823370067ff5e4d5c2f2799173117f0a10f886a847c951c8ca"}]},"solar":{"source":"https://ambientcg.com/view?id=SolarPanel003","license":"CC0-1.0","credit":"ambientCG (SolarPanel003), CC0","from":"SolarPanel003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.0544,"files":[{"path":"mat/solar_512_c.webp","size":512,"kind":"c","bytes":56536,"sha256":"29f4685afb087cbf000ff7c8e43b5d2fca7539ab33ca2eb92963f3a891300394"},{"path":"mat/solar_512_n.webp","size":512,"kind":"n","bytes":5368,"sha256":"84dcf2ffa7e0f15ed0dae7d49686518c7078c28e77ac6c9ffbe8cdcf244aad88"},{"path":"mat/solar_512_orm.webp","size":512,"kind":"orm","bytes":32668,"sha256":"35f28b66901718fc0c44b0d23a4f7a331ee6ec3a3aa805c8c41906107d3febc2"},{"path":"mat/solar_1024_c.webp","size":1024,"kind":"c","bytes":170740,"sha256":"e7679c651ec8e4db48c091f50421f61da123cd766d2e530e95087019267b1de0"},{"path":"mat/solar_1024_n.webp","size":1024,"kind":"n","bytes":22136,"sha256":"f4a8147add53a04a886f7bee812acb1dc3766d50a09c26bd3d02b7a9c8119417"},{"path":"mat/solar_1024_orm.webp","size":1024,"kind":"orm","bytes":92570,"sha256":"325fedc06a6f42eca5506fa091ff8c0ebebf4652eca47ccef461461d52d4053c"}]}}'),Ke={sets:ca},ce=(t,e)=>!!t&&Object.prototype.hasOwnProperty.call(t,e);function J(t,e){if(!e||typeof e!="string")return null;let a=e,s=0;for(;ce(t.aliases,a)&&s++<4;)a=t.aliases[a];const[l,k="",i]=a.split(":");if(i!==void 0||!ce(t.materials,l))return null;const o=t.materials[l];if(k&&!ce(o.variants,k))return null;const n=k?{...o,...o.variants[k]}:{...o};return delete n.variants,{key:e,name:l,variant:k,def:n}}const U=16,Ee=["scorch","weld_seam","drag_marks","dust_settled","plain_frost","frost_lattice","walk_path","condensate_streak","breach_sweep"],la=["factory","watch","after"],q=6,he=8,ma={none:0,scratch:1,grain:2,fibre:3,pores:4},fa=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,da=`
#include <worldpos_vertex>
#ifdef MK_FLAT
  // лист обшивки (src/matkit/dress.js) несёт полуразмеры и середину в плоских координатах; остальное неподвижное - нули
  vMkP = aFlat; vMkN = aFlatN; vMkR = aFlat; vMkH = aMkHalf; vMkM = aMkMid; vMkO = aMkMid;
#else
  vMkP = transformed; vMkN = objectNormal; vMkH = aMkHalf; vMkM = aMkMid;
  vec4 mkW = vec4(transformed, 1.0);
  #ifdef USE_BATCHING
  mkW = batchingMatrix * mkW;
  #endif
  #ifdef USE_INSTANCING
  mkW = instanceMatrix * mkW;
  #endif
  mkW = modelMatrix * mkW;
  // начало координат самой детали в мире: у плиток обшивки одного размера геометрия одна, а лист к листу - разный
  vec4 mkO = vec4(0.0, 0.0, 0.0, 1.0);
  #ifdef USE_BATCHING
  mkO = batchingMatrix * mkO;
  #endif
  #ifdef USE_INSTANCING
  mkO = instanceMatrix * mkO;
  #endif
  vMkO = (modelMatrix * mkO).xyz;
  // обратный изгиб кольца (engine/builder.js bendPoint, RING = 42 м): плоские координаты комнаты
  float mkRr = length(vec2(mkW.z, 42.0 - mkW.y));
  vMkR = vec3(mkW.x, 42.0 - mkRr, atan(mkW.z, 42.0 - mkW.y) * 42.0);
#endif
#ifdef MK_CUT
  vMkCut = aCut;
#else
  vMkCut = 0.0;
#endif
`,ka=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform float uMkAOk; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${he}];
uniform int uMkGlowN; uniform vec4 uMkGlP[${q}]; uniform vec3 uMkGlD[${q}]; uniform vec3 uMkGlC[${q}];      // свет излучателей (glow.js)
uniform vec4 uMkTr[${U}]; uniform vec4 uMkTrB[${U}]; uniform vec4 uMkTrC[${U}]; uniform float uMkDust;
#ifdef MK_VOL
uniform highp sampler3D uMkVol; uniform vec3 uMkVolS; uniform vec4 uMkVolK;      // запечённые следы по площади (state.js bakeVolume)
#endif
// координаты следа на плоскости грани (две оси, кроме главной оси нормали mkAn); раскрывается внутри main
#define MK_Q(d) (mkAn.x > 0.5 ? (d).zy : (mkAn.y > 0.5 ? (d).xz : (d).xy))
uniform float uMkOff;
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
float mkHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float mkNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(mkHash(i), mkHash(i + vec3(1, 0, 0)), f.x), mix(mkHash(i + vec3(0, 1, 0)), mkHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(mkHash(i + vec3(0, 0, 1)), mkHash(i + vec3(1, 0, 1)), f.x), mix(mkHash(i + vec3(0, 1, 1)), mkHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float mkFbm(vec3 p) { return 0.5 * mkNoise(p) + 0.25 * mkNoise(p * 2.03 + 7.1) + 0.125 * mkNoise(p * 4.07 + 3.3) + 0.125 * mkNoise(p * 8.1 + 1.7); }
// нормаль по производным экрана (как perturbNormal2Arb three.js): касательных у геометрии нет и не нужно
vec3 mkPerturb(vec3 N, vec3 q0, vec3 q1, vec2 st0, vec2 st1, vec3 tn) {
  vec3 q1perp = cross(q1, N), q0perp = cross(N, q0);
  vec3 T = q1perp * st0.x + q0perp * st1.x, B = q1perp * st0.y + q0perp * st1.y;
  float det = max(dot(T, T), dot(B, B)), s = det == 0.0 ? 0.0 : inversesqrt(det);
  return normalize(T * (tn.x * s) + B * (tn.y * s) + N * tn.z);
}
`,ua=`
  vec3 mkAn = abs(normalize(vMkN));
  // проекция по главной оси грани; uv в плитках набора
  vec2 mkUv = (mkAn.x > mkAn.y && mkAn.x > mkAn.z) ? vMkP.zy : (mkAn.y > mkAn.z ? vMkP.xz : vMkP.xy);
  mkUv /= uMkTile;
  // производные ДО любых ветвлений (fwidth внутри ветки не определён: GPU Apple, см. materials.js)
  vec3 mkQ0 = dFdx(-vViewPosition), mkQ1 = dFdy(-vViewPosition);
  vec2 mkS0 = dFdx(mkUv), mkS1 = dFdy(mkUv);
  vec4 mkCs = texture2D(uMkC, mkUv), mkOs = texture2D(uMkORM, mkUv);
  vec3 mkTN = texture2D(uMkN, mkUv).xyz * 2.0 - 1.0;
#ifdef MK_TRI
  // компьютер: цвет и шероховатость смешаны по трём осям - без шва на трубах и баллонах. Только где главная ось не
  // преобладает: стены, пол, потолок выровнены по осям, и шесть лишних выборок там не нужны (этап 2, замер 29.11:
  // шейдер библиотеки стоил +48 % кадра стенда). Внутри ветки - выборка по производным, посчитанным ДО неё
  vec3 mkPx = dFdx(vMkP) / uMkTile, mkPy = dFdy(vMkP) / uMkTile;
  if (max(mkAn.x, max(mkAn.y, mkAn.z)) < 0.97) {
    vec3 mkW3 = pow(mkAn, vec3(4.0)); mkW3 /= (mkW3.x + mkW3.y + mkW3.z);
    vec3 q = vMkP / uMkTile;
    mkCs = textureGrad(uMkC, q.zy, mkPx.zy, mkPy.zy) * mkW3.x + textureGrad(uMkC, q.xz, mkPx.xz, mkPy.xz) * mkW3.y + textureGrad(uMkC, q.xy, mkPx.xy, mkPy.xy) * mkW3.z;
    mkOs = textureGrad(uMkORM, q.zy, mkPx.zy, mkPy.zy) * mkW3.x + textureGrad(uMkORM, q.xz, mkPx.xz, mkPy.xz) * mkW3.y + textureGrad(uMkORM, q.xy, mkPx.xy, mkPy.xy) * mkW3.z;
  }
#endif
  vec3 mkCl = mkCs.rgb;
  float mkLum = dot(mkCl, vec3(0.2126, 0.7152, 0.0722));
  vec3 mkBase = uMkColor;
#ifdef USE_COLOR
  mkBase = vColor.rgb;          // оттенок варианта в вершинах (неподвижное: один меш на материал, вариант - цветом)
#endif
  // оттенок: яркость набора относительно его средней, сжатая до uMkContrast (тёмный набор иначе раздувал свои пятна)
  vec3 mkAlb = uMkTint > 0.5 ? mkBase * clamp(mix(1.0, mkLum / max(uMkMean, 0.02), uMkContrast), 0.0, 1.6) : mkCl * mkBase;
  // затенение набора - с силой материала (у краски Paint004 в нём потёки: плейтест 29.11 «фанера»)
  float mkRough = mix(uMkRough.x, uMkRough.y, mkOs.g), mkMetal = uMkMetal, mkAO = mix(1.0, mkOs.r, uMkAOk);
  // лист к листу: у неподвижного - ячейка 1 м (по грани), у тела - сама деталь (по её месту в мире):
  // тон ±7 %, блеск ±0.06. Одинаково ровные поверхности - половина «нарисованного» вида (этап 1, отличие 4)
#ifdef MK_FLAT
  float mkSheet = vMkH.x > 0.0 ? mkHash(floor(vMkM * 3.0) + 0.37) : mkHash(floor(vMkP + vMkN * 0.5) + 0.37);      // лист обшивки - сам лист
#else
  float mkSheet = mkHash(floor(vMkO * 3.0) + 1.91);
#endif
  // плейтест Рена 29.11: тон лист к листу 3-5 %, не «белая рядом с коричневой»
  mkAlb *= 0.98 + 0.04 * mkSheet;
  mkRough = clamp(mkRough + (mkSheet - 0.5) * 0.06, 0.02, 1.0);
  mkTN.xy *= uMkNormal;

  // ── маски износа ──
  vec3 mkPn = vMkP * 7.0;
  float mkN1 = mkFbm(mkPn), mkN2 = mkFbm(vMkP * 23.0 + 5.0);
  // кромка: второе по малости расстояние до граней коробки (на грани одно из трёх - ноль)
  float mkEdge = 0.0, mkSeam = 1.0;
  if (vMkH.x > 0.0) {
    vec3 d = max(vMkH - abs(vMkP - vMkM), 0.0);
    float m1 = min(d.x, min(d.y, d.z)), m3 = max(d.x, max(d.y, d.z)), m2 = d.x + d.y + d.z - m1 - m3;
    mkEdge = 1.0 - smoothstep(0.004, 0.012 + 0.05 * mkN1, m2);
    mkSeam = mix(0.42, 1.0, smoothstep(0.0012, 0.0045, m2));      // затенение в фаске: шов между листами читается линией
  }
  float mkH = vMkR.y - uRoomMin.y;
  // «пол» - низ ВЕРТИКАЛЬНЫХ граней (стены, ножки, ящики у пола); сама плоскость пола грязнится только у стен (углы)
  float mkFloor = (1.0 - smoothstep(0.0, 0.25 + 0.35 * mkN1, mkH)) * (1.0 - mkAn.y);
  vec3 mkD0 = max(vMkR - uRoomMin, 0.0), mkD1 = max(uRoomMax - vMkR, 0.0);
  // угол: близость к ДРУГИМ плоскостям комнаты; своя плоскость не считается (до 30.11 стена была «углом» целиком, и
  // сколы рассыпались по полю листа - плейтест Рена п. 3)
  float mkCorner = clamp((exp(-mkD0.x * 5.0) + exp(-mkD1.x * 5.0)) * (1.0 - mkAn.x) + (exp(-mkD0.z * 5.0) + exp(-mkD1.z * 5.0)) * (1.0 - mkAn.z)
                 + exp(-mkD1.y * 4.0) * (1.0 - mkAn.y), 0.0, 1.0);
  // руки: полоса 0,9-1,3 м на вертикальном; болты листа обшивки: кольцо 3,5 см вокруг точек крепления (вершины листа,
  // отступ 6 см) - там, где крутят ключом
  float mkHand = (smoothstep(0.82, 0.92, mkH) - smoothstep(1.28, 1.38, mkH)) * (1.0 - mkAn.y);
  float mkBolt = 0.0;
  if (vMkH.x > 0.0) {
    vec3 q = abs(vMkP - vMkM), hh = vMkH;
    vec2 qq = mkAn.x > 0.5 ? q.zy : (mkAn.z > 0.5 ? q.xy : q.xz), hv = mkAn.x > 0.5 ? hh.zy : (mkAn.z > 0.5 ? hh.xy : hh.xz);
    mkBolt = 1.0 - smoothstep(0.012, 0.035, length(qq - max(hv - 0.06, 0.0)));
  }
  float mkTouch = 0.0;
  for (int i = 0; i < ${he}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

  // ── краска на подложке: скол по маскам и шуму ──
  // кромка облезает УЧАСТКАМИ: крупный шум вдоль ребра гасит часть длины (29.11 этап 2: сплошная светлая линия по
  // каждому листу обшивки читалась как обводка, а не как износ)
  float mkEdgeRun = smoothstep(0.42, 0.68, mkFbm(vMkP * 2.3 + 11.0));
  // руки краску до грунта не сбивают (плейтест 29.11: клякса посреди столешницы) - они её затирают, это ниже
  float mkWearM = max(max(mkEdge * uMkWear.x * mkEdgeRun, mkFloor * uMkWear.y * 0.8), max(mkCorner * uMkWear.z * 0.6, max(mkHand * uMkWear.w * 0.55, mkBolt * 0.7)));
  float mkScuff = mkTouch * uMkWear.w;
  float mkChip = 0.0;
#ifdef MK_PAINT
  float mkT = mkWearM * 1.25 + (mkN2 - 0.5) * 0.9 + (mkN1 - 0.5) * 0.5;
  // скол только там, где есть износ: без маски шум сам по себе порога не переходит (29.11: точки по всей стене)
  mkChip = smoothstep(0.62, 0.66, mkT) * smoothstep(0.18, 0.4, mkWearM);
  float mkRim = smoothstep(0.52, 0.62, mkT) * smoothstep(0.18, 0.4, mkWearM) * (1.0 - mkChip);          // край краски у скола: темнее, толщина слоя
  vec3 mkUnder = uMkUnder * (0.75 + 0.5 * mkN2);
  mkAlb = mix(mkAlb * (1.0 - 0.35 * mkRim), mkUnder, mkChip);
  mkRough = mix(mkRough, uMkUnderRM.x + 0.15 * mkN1, mkChip);
  mkMetal = mix(mkMetal, uMkUnderRM.y, mkChip);
  mkTN = mix(mkTN, vec3(0.0, 0.0, 1.0), mkChip * 0.8);
  // затёрто руками: краска матовее и чуть темнее, без скола
  mkAlb *= 1.0 - 0.12 * mkScuff * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, min(1.0, mkRough + 0.15), mkScuff);
#else
  // голый металл и прочее: там, где трут, - блеск и светлее; на кромке - тоже
  float mkPolish = max(mkTouch * uMkWear.w, mkEdge * uMkWear.x) * (0.6 + 0.4 * mkN2);
  mkRough = mix(mkRough, mkRough * 0.45, mkPolish);
  mkAlb *= 1.0 + 0.25 * mkPolish * mkMetal;
#endif
  // кольца от посуды и следы ладоней: верх горизонтальных поверхностей на высоте стола (0,6-1,3 м), бледно
  if (vMkN.y > 0.0 && mkAn.y > 0.9 && mkH > 0.6 && mkH < 1.3) {
    vec2 rc = vMkP.xz / 0.22, rf = fract(rc) - 0.5; vec2 ri = floor(rc);
    float rh = mkHash(vec3(ri, 3.7)), rr = 0.17 + 0.06 * mkHash(vec3(ri, 9.1));
    float ring = (1.0 - smoothstep(0.0, 0.025, abs(length(rf + (vec2(mkHash(vec3(ri, 1.3)), mkHash(vec3(ri, 2.9))) - 0.5) * 0.3) - rr))) * step(rh, 0.35);
    mkAlb *= 1.0 - 0.10 * ring;
    mkRough = mix(mkRough, mkRough * 0.7, ring);
  }
  // грязь: у пола и в углах, пятнами; гуще в низинах рельефа (AO набора)
  float mkDirt = clamp(mkFloor * uMkWear.y + mkCorner * uMkWear.z * 0.7, 0.0, 1.0) * smoothstep(0.25, 0.75, mkN1 + (1.0 - mkAO) * 0.4) * (1.0 - mkChip * 0.5);
  mkAlb = mix(mkAlb, mkAlb * vec3(0.52, 0.47, 0.40), mkDirt * 0.85);
  mkRough = mix(mkRough, max(mkRough, 0.82), mkDirt * 0.7);
  mkMetal *= 1.0 - mkDirt * 0.6;

  // ── состояние отсека (src/matkit/state.js): следы поверх любого материала, в координатах комнаты ──
  // пыль общим уровнем: верх горизонтального, гуще в низинах рельефа и в углах
  float mkDu = uMkDust * smoothstep(0.55, 0.95, vMkN.y > 0.0 ? mkAn.y : 0.0) * (0.55 + 0.45 * mkN1) * (0.7 + 0.3 * (1.0 - mkAO) + 0.3 * mkCorner);
  // виды - SHADER_KINDS state.js по порядку; цель - коробка (центр T.xyz, полуразмер C.xyz), возраст C.w: 0 заводское,
  // 1 дни вахты, 2 после. Вне коробки (с запасом 2 см) след не считается
  // собирается только нужное комнате (index.js): MK_TRACES - число шейдерных следов, MK_K_<вид> - есть такой вид.
  // Без этого SwiftShader стенда исполнял все девять веток в каждом из 16 проходов: кадр «Камбуза» 2,4 -> 11,4 с
#ifdef MK_TRACES
  for (int i = 0; i < MK_TRACES; i++) {
    vec4 T = uMkTr[i], B = uMkTrB[i], Cx = uMkTrC[i];
    if (B.x < -0.5) continue;
    vec3 d = vMkR - T.xyz, ad = abs(d);
    if (any(greaterThan(ad, Cx.xyz + 0.02))) continue;
    // ЦЕНА (Рен 30.11: не больше +30 % к main на стенде, сторож tools/mat_cost.mjs): здесь только общее и дешёвое. Шум
    // своего следа считают малые цели (подпалина, шов, решётка); следы по площади (пыль, иней, тропа, выброс) берут шум
    // материала mkN1/mkN2, он уже посчитан - на большой цели свой шум на каждой точке стоил «Холодильной» +80 % кадра
    float k = B.w, kind = B.x, age = Cx.w, fresh = step(1.5, age), old = step(0.5, age) * (1.0 - fresh);
    // край коробки: 1 внутри, к границе гаснет (следы по площади)
    vec3 ein = Cx.xyz - ad; float edgeIn = smoothstep(0.0, 0.12, min(min(ein.x + (mkAn.x > 0.5 ? 1.0 : 0.0), ein.y + (mkAn.y > 0.5 ? 1.0 : 0.0)), ein.z + (mkAn.z > 0.5 ? 1.0 : 0.0)));
#ifdef MK_K_SCORCH
    if (abs(kind - 0.0) < 0.5) {                     // scorch: чёрный центр, кайма побежалости (свежая - синева, старая - бурая), редкие лучи искр
      float dist = length(d); if (dist > T.w) continue;           // только круг, не вся коробка цели
      vec2 q = MK_Q(d); float f = 1.0 - smoothstep(0.15 * T.w, T.w, dist), nz = mkN2;
      float c = f * (0.65 + 0.5 * nz) * k, rr = dist / T.w, rim = smoothstep(0.55, 0.8, rr) * (1.0 - smoothstep(0.85, 1.0, rr));
      // лучи искр: угол без atan - доля вдоль двух осей, хэш сектора (36 секторов)
      vec2 qn = q / max(length(q), 1e-4); float sa = (qn.y >= 0.0 ? 1.0 - qn.x : 3.0 + qn.x) * 9.0, w = 1.0 - abs(fract(sa) - 0.5) * 2.0;
      float ray = step(0.8, mkHash(vec3(floor(sa), T.xz))) * (1.0 - rr) * smoothstep(0.75, 1.0, w);
      mkAlb = mix(mkAlb, vec3(0.025, 0.02, 0.018), clamp(c + ray * 0.4 * k, 0.0, 0.92));
      mkAlb = mix(mkAlb, mkAlb * mix(vec3(0.55, 0.38, 0.22), vec3(0.42, 0.45, 0.78), fresh), rim * (0.6 - 0.2 * old) * k);
      mkRough = mix(mkRough, 0.92, clamp(c, 0.0, 1.0)); mkMetal *= 1.0 - clamp(c, 0.0, 1.0);
    }
#endif
#ifdef MK_K_WELD_SEAM
    if (abs(kind - 1.0) < 0.5) {              // weld_seam: грубый валик вдоль dir (dir 0 - вертикальный), побежалость; старый - темнее
      vec3 ax = length(B.yz) > 0.1 ? vec3(B.y, 0.0, B.z) : vec3(0.0, 1.0, 0.0); float t = clamp(dot(d, ax), -T.w, T.w); float dl = length(d - ax * t);
      if (dl > 0.07) continue;
      float nz = mkNoise(vMkR * 9.0 + float(i) * 3.1);
      float wob = 0.004 * sin(t * 90.0 + nz * 3.0), bead = 1.0 - smoothstep(0.007 + wob, 0.014 + wob, dl), halo = (1.0 - smoothstep(0.014, 0.06, dl)) * (1.0 - bead);
      mkAlb = mix(mkAlb, vec3(0.16, 0.16, 0.17) * (0.8 + 0.4 * mkNoise(vMkR * 300.0)) * (1.0 - 0.3 * old), bead * k);
      mkAlb = mix(mkAlb, mkAlb * mix(vec3(0.6, 0.5, 0.42), mix(vec3(0.45, 0.5, 0.85), vec3(0.75, 0.5, 0.3), smoothstep(0.014, 0.06, dl)), 1.0 - 0.6 * old), halo * 0.7 * k);
      mkRough = mix(mkRough, 0.45, bead * k); mkMetal = mix(mkMetal, 0.85, bead * k);
    }
#endif
#ifdef MK_K_DRAG_MARKS
    if (abs(kind - 2.0) < 0.5) {              // drag_marks: парные борозды вдоль dir, светлый металл, по полу
      vec2 dir = B.yz, perp = vec2(-dir.y, dir.x); float along = dot(d.xz, dir), side = dot(d.xz, perp);
      float pair = (1.0 - smoothstep(0.015, 0.03, abs(abs(side) - 0.12))) * (1.0 - smoothstep(0.7 * T.w, T.w, abs(along)));
      float lines = smoothstep(0.55, 1.0, mkNoise(vec3(side * 160.0, 0.0, along * 2.0))) * pair * mkAn.y;
      mkAlb = mix(mkAlb, vec3(0.62, 0.64, 0.66), lines * 0.8 * k); mkRough = mix(mkRough, 0.22, lines * k); mkMetal = mix(mkMetal, 1.0, lines * k);
    }
#endif
#ifdef MK_K_DUST_SETTLED
    if (abs(kind - 3.0) < 0.5) {              // dust_settled: ровная нетронутая пыль на горизонтальном внутри цели
      // у высокой цели (галерея, стеллаж) - только верх: настил, а не пол под ним
      if (vMkN.y < 0.5 || (Cx.y > 0.3 && d.y < Cx.y * 0.4)) continue;
      mkDu = max(mkDu, edgeIn * k * (0.75 + 0.25 * mkN1));
    }
#endif
#ifdef MK_K_PLAIN_FROST
    if (abs(kind - 4.0) < 0.5) {              // plain_frost: налёт без рисунка, островами; гуще к краю цели, к углам и кромкам
      // холодный бело-голубой налёт с мелкой зернью (на кремовой краске белый без оттенка не читался)
      float isl = smoothstep(0.38, 0.66, (0.65 * mkN1 + 0.35 * mkN2) + 0.25 * (1.0 - edgeIn) + 0.3 * mkCorner + 0.25 * mkEdge);
      float fr = isl * k * (0.75 + 0.25 * mkN2);
      mkAlb = mix(mkAlb, vec3(0.74, 0.82, 0.9), fr * 0.9); mkRough = mix(mkRough, 0.55, fr); mkMetal *= 1.0 - fr;
    }
#endif
#ifdef MK_K_FROST_LATTICE
    if (abs(kind - 5.0) < 0.5) {              // frost_lattice: по шву (как weld_seam) решётка: ветка, и втрое меньше; не тает
      vec3 ax = length(B.yz) > 0.1 ? vec3(B.y, 0.0, B.z) : vec3(0.0, 1.0, 0.0); float t = dot(d, ax); float dl = length(d - ax * clamp(t, -T.w, T.w));
      if (dl > 0.1) continue;
      vec2 q = MK_Q(d); float nz = mkNoise(vMkR * 9.0 + float(i) * 3.1);
      vec2 g1 = abs(fract(q * 22.0) - 0.5), g3 = abs(fract(q * 66.0) - 0.5);
      float lat = max(1.0 - smoothstep(0.03, 0.08, min(g1.x, g1.y)), 0.6 * (1.0 - smoothstep(0.03, 0.08, min(g3.x, g3.y))));
      float band = 1.0 - smoothstep(0.02, 0.06 + 0.03 * nz, dl);
      mkAlb = mix(mkAlb, vec3(0.86, 0.9, 0.92), lat * band * k * 0.9); mkRough = mix(mkRough, 0.35, lat * band * k);
    }
#endif
#ifdef MK_K_WALK_PATH
    if (abs(kind - 6.0) < 0.5) {              // walk_path: вытертая тропа - пыль и грязь стёрты, металл светлее и глаже
      float p = edgeIn * mkAn.y * k * (0.6 + 0.4 * smoothstep(0.3, 0.7, mkN1));
      mkDu *= 1.0 - p; mkAlb = mix(mkAlb, mkAlb * 1.3 + 0.03, p * 0.7); mkRough = mix(mkRough, mkRough * 0.5, p); mkMetal = mix(mkMetal, max(mkMetal, 0.7), p * 0.6);
    }
#endif
#ifdef MK_K_CONDENSATE_STREAK
    if (abs(kind - 7.0) < 0.5) {              // condensate_streak: потёки сверху вниз по вертикальному, мокрые, с тёмной кромкой внизу
      if (mkAn.y > 0.5) continue;
      // колонка потёка - хэш полосы 5,5 см (шум не нужен: потёк ровный по ширине)
      float u = mkAn.x > 0.5 ? d.z : d.x, col = mkHash(vec3(floor(u * 18.0), float(i), 7.0)), len = Cx.y * 2.0 * (0.3 + 0.7 * col);
      float fromTop = Cx.y - d.y, wet = step(0.55, col) * (1.0 - smoothstep(len * 0.8, len, fromTop)) * (1.0 - mkAn.y);
      float tide = step(0.55, col) * (1.0 - smoothstep(0.0, 0.025, abs(fromTop - len * 0.9))) * (1.0 - mkAn.y);
      mkAlb = mix(mkAlb, mkAlb * 0.72, wet * k); mkAlb = mix(mkAlb, mkAlb * 0.45, tide * k * 0.8); mkRough = mix(mkRough, 0.2, wet * k);
    }
#endif
#ifdef MK_K_BREACH_SWEEP
    if (abs(kind - 8.0) < 0.5) {                              // breach_sweep: полоса у стены - мелкий мусор и иней штрихами вдоль dir, к стене гуще
      vec2 dir = length(B.yz) > 0.1 ? B.yz : vec2(0.0, 1.0); float along = dot(d.xz, dir) / max(dot(abs(dir), Cx.xz), 0.01);
      float dens = edgeIn * mkAn.y * smoothstep(-1.0, 1.0, along) * k;
      if (dens < 0.01) continue;
      // штрихи вдоль выброса: хэш полоски 1,7 см поперёк и длина по шуму материала (без своего шума на точку)
      float side = dot(d.xz, vec2(-dir.y, dir.x)), sh = mkHash(vec3(floor(side * 60.0), T.xz));
      float grit = step(0.72, mkN2) * dens, streak = step(0.7, sh) * smoothstep(0.45, 0.75, mkN1 + 0.3 * sh) * dens;
      mkAlb = mix(mkAlb, vec3(0.06, 0.055, 0.05), grit * 0.8); mkAlb = mix(mkAlb, vec3(0.8, 0.83, 0.86), streak * 0.6); mkRough = mix(mkRough, 0.85, max(grit, streak));
    }
#endif
  }
#endif
#ifdef MK_VOL
  // следы по площади - одной выборкой запечённого объёма; огибающая из объёма, рисунок из шума материала (как в цикле)
  {
    vec3 vn = vec3(textureSize(uMkVol, 0)), vuv = (clamp(vMkR / uMkVolS, 0.0, 1.0) * (vn - 1.0) + 0.5) / vn;
    vec4 V = texture(uMkVol, vuv);
#ifdef MK_V_PLAIN_FROST
    if (V.r > 0.004) {                    // обычный иней: острова, гуще к краю цели, к углам и кромкам
      float isl = smoothstep(0.38, 0.66, 0.65 * mkN1 + 0.35 * mkN2 + 0.25 * (1.0 - smoothstep(0.0, 0.6, V.r)) + 0.3 * mkCorner + 0.25 * mkEdge);
      float fr = isl * V.r * (0.75 + 0.25 * mkN2);
      mkAlb = mix(mkAlb, vec3(0.74, 0.82, 0.9), fr * 0.9); mkRough = mix(mkRough, 0.55, fr); mkMetal *= 1.0 - fr;
    }
#endif
#ifdef MK_V_DUST_SETTLED
    if (vMkN.y > 0.5) mkDu = max(mkDu, V.g * (0.75 + 0.25 * mkN1));
#endif
#ifdef MK_V_CONDENSATE_STREAK
    if (V.b > 0.004 && mkAn.y < 0.5) {    // потёки: колонка 5,5 см с длиной по хэшу; объём даёт долю высоты от верха цели
      float u = mkAn.x > 0.5 ? vMkR.z : vMkR.x, col = mkHash(vec3(floor(u * 18.0), 7.0, 3.0)), thr = 1.0 - (0.3 + 0.7 * col) * 0.9;
      float wet = step(0.55, col) * smoothstep(thr - 0.04, thr, V.b), tide = step(0.55, col) * (1.0 - smoothstep(0.0, 0.012, abs(V.b - thr)));
      mkAlb = mix(mkAlb, mkAlb * 0.72, wet * uMkVolK.x); mkAlb = mix(mkAlb, mkAlb * 0.45, tide * uMkVolK.x * 0.8); mkRough = mix(mkRough, 0.2, wet * uMkVolK.x);
    }
#endif
#if defined(MK_V_WALK_PATH) || defined(MK_V_BREACH_SWEEP)
    if (mkAn.y > 0.5 && V.a > 0.004) {
      if (V.a < 0.5) {                    // тропа: пыль и грязь стёрты, металл светлее и глаже
        float p = V.a * 2.0 * (0.6 + 0.4 * smoothstep(0.3, 0.7, mkN1));
        mkDu *= 1.0 - p; mkAlb = mix(mkAlb, mkAlb * 1.3 + 0.03, p * 0.7); mkRough = mix(mkRough, mkRough * 0.5, p); mkMetal = mix(mkMetal, max(mkMetal, 0.7), p * 0.6);
      } else {                            // выброс: крупа и иней штрихами вдоль направления, к стене гуще
        float dens = (V.a - 0.5) * 2.0; vec2 dir = uMkVolK.yz;
        float sh = mkHash(vec3(floor(dot(vMkR.xz, vec2(-dir.y, dir.x)) * 60.0), 1.0, 9.0));
        float grit = step(0.72, mkN2) * dens, streak = step(0.7, sh) * smoothstep(0.45, 0.75, mkN1 + 0.3 * sh) * dens;
        mkAlb = mix(mkAlb, vec3(0.06, 0.055, 0.05), grit * 0.8); mkAlb = mix(mkAlb, vec3(0.8, 0.83, 0.86), streak * 0.6); mkRough = mix(mkRough, 0.85, max(grit, streak));
      }
    }
#endif
  }
#endif
  mkAlb = mix(mkAlb, vec3(0.56, 0.54, 0.5), clamp(mkDu, 0.0, 0.85)); mkRough = mix(mkRough, 1.0, clamp(mkDu, 0.0, 1.0)); mkMetal *= 1.0 - clamp(mkDu, 0.0, 1.0);

  // ── грань среза: сердцевина в метрах мира ──
#ifdef MK_CUT
  if (vMkCut > 0.5) {
    vec3 cP = vMkP;
    vec3 cc = length(uMkCore) > 0.0 ? uMkCore : mkBase;
    float pat = 1.0;
    if (uMkCorePat > 0.5 && uMkCorePat < 1.5) pat = 0.82 + 0.18 * mkNoise(vec3(cP.x * 3.0, cP.y * 400.0, cP.z * 3.0));                       // сталь: штрихи
    else if (uMkCorePat < 2.5 && uMkCorePat > 1.5) pat = 0.72 + 0.28 * (0.5 + 0.5 * sin(length(cP.xy * vec2(1.0, 0.3)) * 90.0 + mkFbm(cP * 8.0) * 9.0)); // дерево
    else if (uMkCorePat < 3.5 && uMkCorePat > 2.5) pat = 0.65 + 0.45 * mkFbm(cP * 90.0);                                                     // вата
    else if (uMkCorePat > 3.5) pat = 0.8 + 0.2 * step(0.45, mkNoise(cP * 160.0));                                                            // поролон
    mkAlb = cc * pat; mkRough = uMkCoreRM.x; mkMetal = uMkCoreRM.y; mkTN = vec3(0.0, 0.0, 1.0); mkAO = 1.0;
  }
#endif
  if (uMkOff > 0.5) { mkAlb = uMkColor; mkRough = mix(uMkRough.x, uMkRough.y, 0.5); mkMetal = uMkMetal; mkTN = vec3(0.0, 0.0, 1.0); mkAO = 1.0; }
  mkAO *= mkSeam;
  diffuseColor.rgb = mkAlb * mix(1.0, mkSeam, 0.6);
`,ba=`
  {
    vec3 gIrr = vec3(0.0), gn = normalize(vMkN);
    for (int i = 0; i < ${q}; i++) {
      if (i >= uMkGlowN) break;
      vec3 L = uMkGlP[i].xyz - vMkR; float d2 = dot(L, L);
      if (d2 > 9.0) continue;
      vec3 l = L * inversesqrt(max(d2, 1e-4));
      // обёрнутый косинус: экран лежит в плоскости стены, и стена вокруг него иначе не получала бы ничего (ореол на панелях)
      float nl = clamp((dot(gn, l) + 0.35) / 1.35, 0.0, 1.0), el = 0.3 + 0.7 * max(dot(-l, uMkGlD[i]), 0.0), s = uMkGlP[i].w;
      gIrr += uMkGlC[i] * nl * el / (d2 + s * s) * (1.0 - smoothstep(4.0, 9.0, d2));
    }
    reflectedLight.directDiffuse += gIrr * BRDF_Lambert(diffuseColor.rgb);
  }`;function ha(t,e){Object.assign(t.uniforms,e.userData.mk),t.vertexShader=fa+t.vertexShader.replace("#include <worldpos_vertex>",da),t.fragmentShader=ka+t.fragmentShader.replace("#include <map_fragment>",ua).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+ba)}function pa(t){return"mk1:"+Object.keys(t).sort().map(e=>t[e]===""?e:e+"="+t[e]).join(",")}const Ma={c:()=>le([204,204,204,255],!0),n:()=>le([128,128,255,255],!1),orm:()=>le([255,140,0,255],!1)};function le(t,e){const a=new He(new Uint8Array(t),1,1,Te);return a.colorSpace=e?Ne:Se,a.needsUpdate=!0,a}function va(t,e){const a=t&&t.moods||{},s=t&&t.kitMood&&t.kitMood[e]||"warm_living";return{name:s,...a[s]||{tint:[1.05,1,.93],env:1,emerg:.12}}}const _a="watch";function Ge(t,e){const a=e.on||{},s=Object.keys(a);if(s.length!==1)return"on: нужна ровно одна цель (деталь, проём, пол, потолок или стена)";const l=t.G||.5,[k,i,o]=t.size,n=e.span||[1,1],[m]=s,u=a[m],b=(r,h,f)=>Number.isInteger(r)&&r>=0&&r+h<=f+1e-6;if(m==="prefab"){const r=[1/0,1/0,1/0,-1/0,-1/0,-1/0],h=(d,x)=>{for(let _=0;_<3;_++)r[_]=Math.min(r[_],d[_]),r[_+3]=Math.max(r[_+3],x[_])};let f=null,c=0,v=!1;for(const d of t.statics)d.prefab===u&&d.kind!=="glass"&&h([d.x0,d.y0,d.z0],[d.x1,d.y1,d.z1]);for(const d of t.hatches||[])d.id===u&&(h([d.x0,-.02,d.z0],[d.x1,.02,d.z1]),v=!0);for(const d of t.parts)if(d.prefab===u){const x=Math.hypot(d.h[0],d.h[2]),_=d.yaw||0,A=_?x:d.h[0],w=_?x:d.h[2];h([d.p[0]-A,d.p[1]-d.h[1],d.p[2]-w],[d.p[0]+A,d.p[1]+d.h[1],d.p[2]+w]),f=d.id,c++}return r[3]>r[0]?{box:r,part:c===1?f:null,parts:c,hatch:v}:`prefab ${u}: в комнате нет`}if(m==="portal"){const r=t.portals.find(v=>v.id===u);if(!r)return`portal ${u}: в комнате нет`;const h=r.y0||0,f=.06;return{box:{W:[0,h,r.a0,f,r.y1,r.a1],E:[k-f,h,r.a0,k,r.y1,r.a1],S:[r.a0,h,0,r.a1,r.y1,f],N:[r.a0,h,o-f,r.a1,r.y1,o]}[r.side],wall:r.side}}if(m==="floor"||m==="ceiling"){if(!Array.isArray(u)||u.length!==2)return`${m}: [i, k]`;let[r,h]=u,[f,c]=n;if(e.to){const[d,x]=e.to;f=Math.abs(d-r)+1,c=Math.abs(x-h)+1,r=Math.min(r,d),h=Math.min(h,x)}if(!b(r,f,k/l)||!b(h,c,o/l))return`${m} ${JSON.stringify(u)}: вне комнаты`;const v=m==="floor"?0:i;return{box:[r*l,v-.06,h*l,(r+f)*l,v+.12,(h+c)*l],floor:m==="floor"}}if(m==="wall"){if(!u||!"WESN".includes(u.side)||!Array.isArray(u.at))return"цель на стене: сторона и клетка [по длине, по высоте]";const r="WE".includes(u.side)?o:k,[h,f]=u.at,[c,v]=n;if(!b(h,c,r/l)||!b(f,v,i/l))return`стена ${JSON.stringify(u)}: клетка за пределами`;const d=h*l,x=(h+c)*l,_=f*l,A=(f+v)*l,w=.08;return{box:{W:[0,_,d,w,A,x],E:[k-w,_,d,k,A,x],S:[d,_,0,x,A,w],N:[d,_,o-w,x,A,o]}[u.side],wall:u.side}}return`on: непонятная цель ${m}`}const De=["dust_settled","plain_frost","condensate_streak","walk_path","breach_sweep"];function xa(t={},e=null,{areaInLoop:a=!1}={}){const s=Array.from({length:U},()=>new B(0,-100,0,0)),l=Array.from({length:U},()=>new B(-1,1,0,0)),k=Array.from({length:U},()=>new B(0,0,0,0));let i=0;const o=new Set;for(const n of t.traces||[]){const m=Ee.indexOf(n.kind);if(m<0||i>=U||!e||!a&&De.includes(n.kind))continue;const u=Ge(e,n);if(typeof u=="string")continue;const[b,r,h,f,c,v]=u.box,d=n.dir||[1,0],x=Math.hypot(d[0],d[1]),_=(f-b)/2,A=(c-r)/2,w=(v-h)/2;s[i].set((b+f)/2,(r+c)/2,(h+v)/2,Math.max(_,A,w)),l[i].set(m,x?d[0]/x:0,x?d[1]/x:0,n.strength),k[i].set(_,A,w,la.indexOf(n.age||_a)),i++,o.add(n.kind)}return{uMkTr:{value:s},uMkTrB:{value:l},uMkTrC:{value:k},uMkDust:{value:t.dust??0},count:i,kinds:[...o]}}function ga(t={},e=null,{step:a=.125}={}){const s=(t.traces||[]).filter(f=>De.includes(f.kind));if(!s.length||!e)return null;const[l,k,i]=e.size,o=Math.ceil(l/a)+1,n=Math.ceil(k/a)+1,m=Math.ceil(i/a)+1,u=new Uint8Array(o*n*m*4);let b=0,r=[0,1];const h=(f,c)=>Math.max(0,Math.min(1,f/c));for(const f of s){const c=Ge(e,f);if(typeof c=="string")continue;const[v,d,x,_,A,w]=c.box,R=(v+_)/2,N=(d+A)/2,M=(x+w)/2,p=[(_-v)/2,(A-d)/2,(w-x)/2];if(f.kind==="condensate_streak"&&(b=Math.max(b,f.strength)),f.kind==="breach_sweep"&&f.dir){const C=Math.hypot(f.dir[0],f.dir[1])||1;r=[f.dir[0]/C,f.dir[1]/C]}const z=Math.max(0,Math.floor((v-.02)/a)),y=Math.min(o-1,Math.ceil((_+.02)/a)),g=Math.max(0,Math.floor((d-.02)/a)),E=Math.min(n-1,Math.ceil((A+.02)/a)),O=Math.max(0,Math.floor((x-.02)/a)),T=Math.min(m-1,Math.ceil((w+.02)/a));for(let C=O;C<=T;C++)for(let S=g;S<=E;S++)for(let P=z;P<=y;P++){const D=[P*a,S*a,C*a],H=[D[0]-R,D[1]-N,D[2]-M];let G=1e9;for(let F=0;F<3;F++)Math.abs(H[F])>p[F]+a?G=-1:p[F]>.15&&(G=Math.min(G,p[F]-Math.abs(H[F])));if(G<0)continue;const oe=G>1e8?1:h(G+a*.5,.12),pe=((C*n+S)*o+P)*4,Y=(F,Z)=>{u[pe+F]=Math.max(u[pe+F],Math.round(255*Math.max(0,Math.min(1,Z))))};if(f.kind==="plain_frost")Y(0,f.strength*oe);else if(f.kind==="dust_settled")p[1]>.3&&H[1]<p[1]*.4||Y(1,f.strength*oe);else if(f.kind==="condensate_streak")Y(2,p[1]-H[1]<=2*p[1]?1-(p[1]-H[1])/(2*p[1]):0);else if(f.kind==="walk_path")Y(3,.5*f.strength*oe);else if(f.kind==="breach_sweep"){const F=(H[0]*r[0]+H[2]*r[1])/Math.max(Math.abs(r[0])*p[0]+Math.abs(r[1])*p[2],.01),Z=Math.min(1,Math.max(0,(F+1)/2));Y(3,.5+.5*f.strength*oe*Z*Z*(3-2*Z))}}}return{data:u,nx:o,ny:n,nz:m,step:a,wetK:b,bdir:r,kinds:[...new Set(s.map(f=>f.kind))]}}const xe={phone:{size:512,tri:!1,aniso:2,bolt:"quad"},desktop:{size:1024,tri:!0,aniso:8,bolt:"quad"},high:{size:1024,tri:!0,aniso:16,bolt:"quad"},cine:{size:1024,tri:!0,aniso:16,bolt:"solid"}},me=t=>new ae(t),fe=new Map,ue=new Set;function de(t,e,a,s,l){const k=`${e}:${a}:${s}`;if(fe.has(k))return fe.get(k);const i=Ke.sets[e],o=i&&i.files.find(m=>m.size===a&&m.kind===s),n={value:Ma[s]()};if(o&&typeof Image<"u"){const m=new Promise(u=>{const b=new Image;b.decoding="async",b.onload=()=>{const r=new qe(b);r.colorSpace=s==="c"?Ne:Se,r.wrapS=r.wrapT=$e,r.anisotropy=l,r.needsUpdate=!0;const h=n.value;n.value=r,h.dispose(),u(!0)},b.onerror=()=>u(!1),b.src=t+o.path});ue.add(m),m.then(()=>ue.delete(m))}return fe.set(k,n),n}function ya({tier:t="desktop",size:e=null,touch:a=[],base:s="",kit:l="",state:k=null,room:i=null,heavy:o=!1}={}){const n=xe[t]||xe.desktop,m={uRoomMin:{value:new K(0,0,0)},uRoomMax:{value:e?new K(...e):new K(1e3,1e3,1e3)}},u={value:Array.from({length:he},(M,p)=>a[p]?new B(a[p][0],a[p][1],a[p][2],a[p][3]||.35):new B(0,-100,0,0))},b={value:0},{count:r,kinds:h,...f}=xa(k||{},i,{areaInLoop:o});f.uMkGlowN={value:0},f.uMkGlP={value:Array.from({length:q},()=>new B)},f.uMkGlD={value:Array.from({length:q},()=>new K(0,0,1))},f.uMkGlC={value:Array.from({length:q},()=>new K)};const c=o?Object.fromEntries([["MK_TRACES",String(U)],...Ee.map(M=>["MK_K_"+M.toUpperCase(),""])]):r?Object.fromEntries([["MK_TRACES",String(r)],...h.map(M=>["MK_K_"+M.toUpperCase(),""])]):{},v=o?null:ga(k||{},i,{step:t==="phone"?.25:.125});let d=null;if(v){d=new Le(v.data,v.nx,v.ny,v.nz),d.format=Te,d.type=Ie,d.minFilter=d.magFilter=Be,d.wrapS=d.wrapT=d.wrapR=Ve,d.unpackAlignment=1,d.needsUpdate=!0,c.MK_VOL="";for(const M of v.kinds)c["MK_V_"+M.toUpperCase()]="";f.uMkVol={value:d},f.uMkVolS={value:new K((v.nx-1)*v.step,(v.ny-1)*v.step,(v.nz-1)*v.step)},f.uMkVolK={value:new B(v.wetK,v.bdir[0],v.bdir[1],0)}}const x=new Map,_=[];function A(M,{flat:p=!1,cut:z=!1,vertex:y=!1}={}){const g=M.def;if(g.class==="glow"){const G=Ue(g.color,g.power);return G.userData.mkName=M.name,G}if(g.class==="glass"){const G=new Me({color:g.color,roughness:g.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return G.userData.mkName=M.name,G}const E=Ke.sets[g.set],O=W.cores[g.core],T=g.wear&&g.wear.under?J(W,g.wear.under).def:null,C={};g.class==="paint"&&(C.MK_PAINT=""),p&&(C.MK_FLAT=""),z&&(C.MK_CUT=""),n.tri&&(C.MK_TRI=""),Object.assign(C,c);const S=g.wear||{},P={uMkC:de(s,g.set,n.size,"c",n.aniso),uMkN:de(s,g.set,n.size,"n",n.aniso),uMkORM:de(s,g.set,n.size,"orm",n.aniso),uMkTile:{value:E.tile},uMkColor:{value:me(g.color)},uMkRough:{value:new ie(g.rough[0],g.rough[1])},uMkMetal:{value:g.metal},uMkNormal:{value:g.normal??1},uMkTint:{value:g.tint?1:0},uMkMean:{value:E.mean||.6},uMkContrast:{value:g.contrast??.6},uMkAOk:{value:g.ao??1},uMkWear:{value:new B(S.edge||0,S.floor||0,S.corner||0,S.touch||0)},uMkUnder:{value:me(T?T.color:"#000000")},uMkUnderRM:{value:new ie(T?T.rough[0]:.5,T?T.metal:0)},uMkCore:{value:O.color?me(O.color):new ae(0,0,0)},uMkCoreRM:{value:new ie(O.rough,O.metal)},uMkCorePat:{value:ma[O.pattern]||0},uRoomMin:m.uRoomMin,uRoomMax:m.uRoomMax,uMkTouch:u,uMkOff:b,...f},D=new Me({color:16777215,roughness:1,metalness:1,vertexColors:y});D.defines=C,D.userData.mk=P,D.userData.mkName=M.name,D.userData.mkKey=M.key,D.onBeforeCompile=G=>ha(G,D);const H=pa(C);return D.customProgramCacheKey=()=>H,_.push(D),D}function w(M,{cut:p=!1,vertex:z=!1}={}){const y=(p?"cut|":"body|")+(z?"v|":"")+M;if(x.has(y))return x.get(y);const g=J(W,M);if(!g)throw new Error("matkit: нет материала "+M);const E=A(g,{cut:p&&g.def.class!=="glow"&&g.def.class!=="glass",vertex:z&&g.def.class!=="glow"&&g.def.class!=="glass"});return x.set(y,E),E}const R={};for(const M of[...Object.keys(W.aliases),...Object.keys(W.materials)]){const p=J(W,M);p&&p.def.class!=="glow"&&(R[M]=["mk_"+p.name,new ae(p.def.color).getHex()])}for(const[M,p]of Object.entries(W.materials))for(const z of Object.keys(p.variants||{})){const y=J(W,M+":"+z);y.def.class!=="glow"&&(R[M+":"+z]=["mk_"+M,new ae(y.def.color).getHex()])}function N(M=null){const p={};for(const z of M||Object.keys(W.materials)){const y=J(W,z);y.def.class!=="glow"&&(p["mk_"+z]=A(y,{flat:!0,vertex:y.def.class!=="glass"}))}return p}return{tier:t,cfg:n,material:w,tints:R,levelMats:N,mood:va(W,l),state:k||{},traceN:r,ready:()=>Promise.all([...ue]),setOff(M){b.value=M?1:0},setGlow(M){const p=(M||[]).slice(0,q);return f.uMkGlowN.value=p.length,p.forEach((z,y)=>{f.uMkGlP.value[y].set(z.p[0],z.p[1],z.p[2],z.size),f.uMkGlD.value[y].set(...z.n),f.uMkGlC.value[y].set(...z.c)}),p.length},glowCount:()=>f.uMkGlowN.value,names:()=>[...x.keys()],dispose(){for(const M of _)M.dispose();d&&d.dispose()}}}const ge="drift.station/0";function We(t,e){const a={},s=[];(!e||e.schema!==ge)&&s.push(`схема: ждём ${ge}`);for(const[n,m]of Object.entries(e&&e.materials||{})){const u=J(t,m);u?u.def.class==="glow"?s.push(`${n}: ${m} светится - огни корпуса не здесь (этап 3)`):a[n]=u:s.push(`${n}: нет в библиотеке ${m}`)}const l=e&&e.sheathing;l&&((!["wall","ceil","floor"].includes(l.key)||!(e.materials||{})[l.key])&&s.push("обшивка: ключ листа - стена, потолок или пол, и он есть в таблице материалов"),l.width>=.3&&l.width<=3||s.push("обшивка: ширина ряда 0,3..3 м"),(!Array.isArray(l.sizes)||!l.sizes.length||!l.sizes.every(n=>n>=.3&&n<=4))&&s.push("обшивка: длины листов 0,3..4 м"),l.gap>0&&l.gap<=.05||s.push("обшивка: шов 0..0,05 м"),l.minW>0&&l.minW<=l.width||s.push("обшивка: наименьший лист от 0 до ширины ряда"),(!Array.isArray(l.roofs)||!l.roofs.length)&&s.push("обшивка: список крыш кольца пуст"),l.under&&!(l.under<=.05&&(e.materials||{})[l.underKey])&&s.push("обшивка: подложка до 0,05 м, её ключ - из таблицы материалов"));const k=e&&e.details,i=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isFinite);if(k){for(const n of["rail","cable","clamp","frame","lid","handle","body","wheel"])k.keys&&(e.materials||{})[k.keys[n]]||s.push(`детали: ключ детали ${n} не из таблицы материалов`);for(const n of k.cables||[])(!i(n.from)||!i(n.to)||!(n.r>0&&n.r<=.1)||!(n.step>=.2))&&s.push(`детали: трасса ${n.id} - концы, радиус до 0,1 м, шаг хомутов от 0,2 м`);for(const n of[...k.handrails||[],...k.hatches||[],...k.valves||[]])i(n.at)||s.push(`детали: ${n.id} - место из трёх чисел`)}const o=e&&e.gate;if(o)for(const[n,m]of Object.entries(o.cams||{}))Number.isInteger(m)&&m>=1||s.push(`ворота: порог вида ${n} - целое от 1`);for(const[n,m]of(e&&e.touch||[]).entries())(!Array.isArray(m.at)||m.at.length!==3||!m.at.every(Number.isFinite))&&s.push(`touch[${n}].at: [x, y, z]`),m.r>0&&m.r<=2||s.push(`touch[${n}].r: 0..2 м`);return{map:a,bad:s}}function wa(t,e){const{map:a}=We(t,e),s={};for(const[l,k]of Object.entries(a))s[l]=["mk_"+k.name,k.def.color];return s}const Fe={plate:.04,windowK:.25};function $(t,e,a,s=0,l=0){const k=new Pe,i=Math.max(0,Math.min(a,t/2-1e-4,e/2-1e-4)),o=s-t/2,n=l-e/2;return k.moveTo(o+i,n),k.lineTo(o+t-i,n),k.quadraticCurveTo(o+t,n,o+t,n+i),k.lineTo(o+t,n+e-i),k.quadraticCurveTo(o+t,n+e,o+t-i,n+e),k.lineTo(o+i,n+e),k.quadraticCurveTo(o,n+e,o,n+e-i),k.lineTo(o,n+i),k.quadraticCurveTo(o,n,o+i,n),k.userData={r:i},k}const za=Math.PI/5,Aa=(t,e)=>e>1?Xe(t,za):t;function Ca(t,e,{band:a=.09,depth:s=.07,seg:l=6,r:k=null}={}){const i=k===null?Math.max(Fe.windowK*e,.08):k,o=$(t+2*a,e+2*a,i+a*.8),n=$(t,e,i);o.holes.push(n);const m=Aa(new ve(o,{depth:s,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:l>3?3:1,curveSegments:l}),l),u=$(t+.02,e+.02,i+.01),b=$(t-.02,e-.02,Math.max(.01,i-.01));u.holes.push(b);const r=new ve(u,{depth:s+.012,bevelEnabled:!1,curveSegments:l}),h=new Je((()=>{const d=new Pe;return d.moveTo(-t/2,-e/2),d.lineTo(t/2,-e/2),d.lineTo(t/2,e/2),d.lineTo(-t/2,e/2),d.lineTo(-t/2,-e/2),d.holes.push($(t,e,i)),d})(),l),f=[],c=Math.max(8,Math.round((t+e)*2/.22)),v=$(t+a,e+a,i+a*.4).getSpacedPoints(c);for(let d=0;d<c;d++)f.push([v[d].x,v[d].y]);return{frame:m,seal:r,cornerFill:h,bolts:f,depth:s,r:i}}function ye(t,e,a=10){const s=new je(t,Math.max(.001,e-2*t),4,a);return s.index?s.toNonIndexed():s}const X={plate:.006,bevel:.0026,minV:.2},we=["vent","handle","label","screen"],Ra=8,be=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Q={W:["x",1,"z","y"],E:["x",-1,"z","y"],S:["z",1,"x","y"],N:["z",-1,"x","y"],F:["y",1,"x","z"],C:["y",-1,"x","z"]};function j(t,e,a,s,l,k,i){const[o,n,m,u]=Q[t.side],b={x:t.x,y:t.y,z:t.z}[o],r={},h=b+n*k,f=b+n*i;return r[o+"0"]=Math.min(h,f),r[o+"1"]=Math.max(h,f),r[m+"0"]=e,r[m+"1"]=a,r[u+"0"]=s,r[u+"1"]=l,r}const ee=(t,e,a,s)=>t.slab(e,a.x0,a.y0,a.z0,a.x1,a.y1,a.z1,s);function Ta(t,e,a,s){const[l,k,i,o]=Q[t.side],n={x:t.x,y:t.y,z:t.z}[l],m={x:0,y:0,z:0};return m[i]=e,m[o]=a,m[l]=n+k*s,[m.x,m.y,m.z]}function Na(t){const[e,a]=Q[t.side];return[e==="x"?a:0,e==="y"?a:0,e==="z"?a:0]}function ne(t,e,a,s,l){const[k,i,o,n]=Q[e.side],m={x:e.x,y:e.y,z:e.z}[k],u={x:new K(1,0,0),y:new K(0,1,0),z:new K(0,0,1)},b=u[o].clone(),r=u[n].clone(),h=u[k].clone().multiplyScalar(i);h.clone().cross(b).dot(r)<0&&b.negate();const f={x:0,y:0,z:0};f[o]=a,f[n]=s,f[k]=m+i*l;const c=t.index?t.toNonIndexed():t.clone();return c.applyMatrix4(new Qe().makeBasis(b,r,h).setPosition(f.x,f.y,f.z)),c}const Sa=["wall","ceil","floor"];function ze(t){const e={};for(const a of Sa)t[a]&&(e["mk_plate_"+a]=["mk_plate_"+a,t[a][1]]);return e}function Pa(t,e){const[a,s,l,k]=Q[t.side],i=X.plate,o=X.bevel,n=s>0?e[a+"0"]:e[a+"1"],m=e[l+"0"],u=e[l+"1"],b=e[k+"0"],r=e[k+"1"],h=(M,p,z)=>{const y={x:0,y:0,z:0};return y[l]=M,y[k]=p,y[a]=n+s*z,[y.x,y.y,y.z]},f=[h(m,b,0),h(u,b,0),h(u,r,0),h(m,r,0)],c=[h(m+o,b+o,i),h(u-o,b+o,i),h(u-o,r-o,i),h(m+o,r-o,i)],v=[[c[0],c[1],c[2],c[3]],[f[0],f[1],c[1],c[0]],[f[1],f[2],c[2],c[1]],[f[2],f[3],c[3],c[2]],[f[3],f[0],c[0],c[3]]],d=[],x=[],_={x:0,y:0,z:0};_[a]=s;const A=(M,p)=>[M[0]-p[0],M[1]-p[1],M[2]-p[2]],w=(M,p)=>[M[1]*p[2]-M[2]*p[1],M[2]*p[0]-M[0]*p[2],M[0]*p[1]-M[1]*p[0]],R=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2,(c[0][2]+c[2][2])/2];for(const M of v){let p=w(A(M[1],M[0]),A(M[2],M[0]));const z=[(M[0][0]+M[2][0])/2,(M[0][1]+M[2][1])/2,(M[0][2]+M[2][2])/2],y=A(z,[R[0]-_.x*i,R[1]-_.y*i,R[2]-_.z*i]);let g=[0,1,2,0,2,3];p[0]*y[0]+p[1]*y[1]+p[2]*y[2]<0&&(g=[0,2,1,0,3,2],p=p.map(O=>-O));const E=Math.hypot(...p)||1;for(const O of g)d.push(...M[O]),x.push(p[0]/E,p[1]/E,p[2]/E)}const N=new Oe;return N.setAttribute("position",new re(d,3)),N.setAttribute("normal",new re(x,3)),N}function Ae(t,e,a,s,l,k){const i=Math.max(0,Math.min(l,(e-t)/2-1e-4,(s-a)/2-1e-4)),o=[],n=[[e-i,a+i,-Math.PI/2],[e-i,s-i,0],[t+i,s-i,Math.PI/2],[t+i,a+i,Math.PI]];for(const[m,u,b]of n)for(let r=0;r<=k;r++){const h=b+r/k*Math.PI/2;o.push([m+i*Math.cos(h),u+i*Math.sin(h)])}return o}function Oa(t,e,{r:a=Fe.plate,seg:s=2}={}){const[l,k,i,o]=Q[t.side],n=X.plate,m=X.bevel*1.6,u=k>0?e[l+"0"]:e[l+"1"],b=e[i+"0"],r=e[i+"1"],h=e[o+"0"],f=e[o+"1"],c=(T,C,S)=>{const P={x:0,y:0,z:0};return P[i]=T,P[o]=C,P[l]=u+k*S,new K(P.x,P.y,P.z)},v=Ae(b,r,h,f,a,s).map(([T,C])=>c(T,C,0)),d=Ae(b+m,r-m,h+m,f-m,Math.max(.005,a-m),s).map(([T,C])=>c(T,C,n)),x=(b+r)/2,_=(h+f)/2,A=c(x,_,n);c(x,_,n+1);const w=[],R=v.length;for(let T=0;T<R;T++){const C=(T+1)%R;w.push([A,d[T],d[C]],[v[T],v[C],d[C]],[v[T],d[C],d[T]])}const N=[],M=[],p=new K,z=new K,y=new K,g=new K,E=new K;for(let[T,C,S]of w){y.crossVectors(p.subVectors(C,T),z.subVectors(S,T)).normalize(),g.copy(T).add(C).add(S).divideScalar(3),E.subVectors(g,c(x,_,-1)),y.dot(E)<0&&([C,S]=[S,C],y.negate());for(const P of[T,C,S])N.push(P.x,P.y,P.z),M.push(y.x,y.y,y.z)}const O=new Oe;return O.setAttribute("position",new re(N,3)),O.setAttribute("normal",new re(M,3)),O}function Ka(t,e,a,s,l){const k=a.x1-a.x0,i=a.y1-a.y0,o=a.z1-a.z0,n=(a.x0+a.x1)/2,m=(a.y0+a.y1)/2,u=(a.z0+a.z1)/2,b=l==="phone"?Pa(s,a):Oa(s,a),r=b.attributes.position.count,h=new Float32Array(r*3),f=new Float32Array(r*3);for(let c=0;c<r;c++)h.set([k/2,i/2,o/2],c*3),f.set([n,m,u],c*3);b.setAttribute("aMkHalf",new _e(h,3)),b.setAttribute("aMkMid",new _e(f,3)),t.add("mk_plate_"+e,b)}function Ea(t,e=0,a=.35){if(!"WESN".includes(t.side)||t.hull||be(t.id+":"+e)>=a)return null;const l=we[Math.floor(be(t.id+"#"+e)*we.length)];return l==="screen"&&t.v0<1.2?"label":l==="handle"&&t.v0>1.6?"vent":l}function Ga(t,{tiles:e=[],open:a=new Set,dado:s=.9,seed:l=0,density:k=.35,screens:i=null,keepOpen:o=!1,gap:n=.01,tier:m="desktop",keyOf:u=null}={}){const b=X.plate,r=n,h={plates:0,vent:0,handle:0,label:0,screen:0,emit:[]};let f=0;for(const c of e){if(c.hull||a.has(c.id)&&!o)continue;const v="WESN".includes(c.side),d=v?Math.max(c.v0,s+.03):c.v0,x=c.v1;if(x-d<X.minV)continue;const _=u?u(c):v?"wall":c.side==="C"?"ceil":"floor";Ka(t,_,j(c,c.u0+r,c.u1-r,d+r,x-r,0,b),c,m),h.plates++;const A=v&&d===c.v0?Ea(c,l,k):null;if(!A)continue;const w=(c.u0+c.u1)/2,R=(d+x)/2,N=c.u1-c.u0-.16,M=x-d-.16;if(A==="vent"){ee(t,"steelDark",j(c,w-N/2+.03,w+N/2-.03,R-M*.3,R+M*.3,b-.004,b+.001),{bevel:0});for(let p=0;p<5;p++){const z=R-M*.3+(p+.5)*M*.6/5;ee(t,"steel",j(c,w-N/2+.04,w+N/2-.04,z-.009,z+.009,b,b+.012),{bevel:0})}for(const p of[-1,1])ee(t,"steel",j(c,w+p*(N/2-.015)-.015,w+p*(N/2-.015)+.015,R-M*.32,R+M*.32,b,b+.016),{bevel:0})}else if(A==="handle"){const p=w+N*.35,z=ye(.012,.26,10),y=ye(.009,.05,8).rotateX(Math.PI/2);t.add("steel",ne(z,c,p,R,b+.042));for(const g of[-1,1])t.add("steelDark",ne(y.clone().translate(0,g*.1,.02),c,p,R,b))}else if(A==="label"){const p=c.u0+.12+.11,z=x-.12-.05,y=be(c.id+"c")<.5?"yellow":"white";ee(t,y,j(c,p-.11,p+.11,z-.045,z+.045,b,b+.003),{bevel:0});for(const g of[-1,1])ee(t,"steelDark",j(c,p+g*.09-.006,p+g*.09+.006,z-.006,z+.006,b+.003,b+.006),{bevel:0})}else if(A==="screen"&&i){const p=Math.min(.34,N),z=Math.min(.2,M),y=Ca(p,z,{band:.025,depth:.02,r:.02,seg:3});t.add("steelDark",ne(y.frame,c,w,R,b)),t.add("steelDark",ne(y.cornerFill,c,w,R,b+.008)),t.add("mk_screen",i.quad(c,w,R,p,z,b+.01,f++%Ra)),h.emit.push({kind:"screen",p:Ta(c,w,R,b+.012),n:Na(c),w:p,h:z})}else continue;h[A]++}return h}const Da=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function se(t,e,a){let s=[[t,e]];for(const[l,k]of a)s=s.flatMap(([i,o])=>k<=i||l>=o?[[i,o]]:[[i,Math.min(o,l)],[Math.max(i,k),o]].filter(([n,m])=>m-n>1e-6));return s}function Wa(t=te,e,a=V){const s=e.width,l=e.sizes,k=e.minW,i=[],o=(n,m,u,b,r,h,f,c)=>{let v=h,d=0;for(;v<f-1e-6;){const x=d===0&&m%2?l[0]/2:l[Math.floor(Da(`${n}:${m}:${u}:${d}`)*l.length)],_=f-(v+x)<k?f:Math.min(f,v+x);_-v>=k&&i.push({id:`${n}.${m}.${u}.${d}`,side:"F",x:0,y:c+(e.under||0),z:0,u0:b,u1:r,v0:v,v1:_}),d++,v=_}};for(const[n,m,u,b,r,h]of t){if(!(e.roofs||[]).includes(n))continue;let f=0;for(let c=m;c<u-1e-6;c+=s,f++){const v=u-(c+s)<k?u:Math.min(u,c+s);if(v-c<k)continue;if((a?se(c,v,[[a.x0,a.x1]]):[[c,v]]).forEach(([x,_],A)=>{_-x>=k&&o(n,f,"o"+A,x,_,b,r,h)}),a&&c<a.x1&&v>a.x0){const x=Math.max(c,a.x0),_=Math.min(v,a.x1);_-x>=k&&se(b,r,[[a.z0,a.z1]]).forEach(([A,w],R)=>o(n,f,"c"+R,x,_,A,w,h))}}}return i}function Fa(t,e,a){for(const[l,k,i,o,n,m]of te){if(!(e.roofs||[]).includes(l)||!e.under)continue;const u=k+.01,b=i-.01,r=o+.01,h=n-.01,f=a?se(u,b,[[a.x0,a.x1]]):[[u,b]];for(const[c,v]of f)t.slab(e.underKey,c,m,r,v,m+e.under,h,{bevel:0});if(a&&u<a.x1&&b>a.x0)for(const[c,v]of se(r,h,[[a.z0,a.z1]]))t.slab(e.underKey,Math.max(u,a.x0),m,c,Math.min(b,a.x1),m+e.under,v,{bevel:0})}}function Ha(t,e,{tier:a="desktop"}={}){const s=Wa(te,e,V);return Fa(t,e,V),{...Ga(t,{tiles:s,density:0,gap:e.gap,tier:a,keyOf:()=>e.key}),tiles:s.length}}const L={r:.016,h:.075,post:.028},Ce={h:.03},ke={s:.6,rim:.05,t:.02};function Re(t,e,a,s,l,k,i,o){const n=Math.max(2,Math.round(i/.4)+1),m=k==="x"?[1,0]:[0,1],u=c=>[a+m[0]*(c-i/2),l+m[1]*(c-i/2)];for(let c=0;c<n;c++){const[v,d]=u(i*c/(n-1));t.box(e,v,s+L.h/2,d,L.post,L.h,L.post,{bevel:0})}const[b,r]=u(0),[h,f]=u(i);t.pipe(e,[b,s+L.h,r],[h,s+L.h,f],L.r,{seg:6}),o.push({kind:"handrail",at:[a,s+L.h,l]})}function La(t,e,a,s,l,k,i){t.pipe(e.cable,a,s,l,{seg:6});const o=Math.hypot(s[0]-a[0],s[1]-a[1],s[2]-a[2]),n=Math.max(1,Math.floor(o/k));for(let m=0;m<=n;m++){const u=m/n,b=[a[0]+(s[0]-a[0])*u,a[1]+(s[1]-a[1])*u,a[2]+(s[2]-a[2])*u],r=Math.abs(s[0]-a[0])>Math.abs(s[2]-a[2]);t.box(e.clamp,b[0],b[1],b[2],r?Ce.h:l*2+.02,l*2+.02,r?l*2+.02:Ce.h,{bevel:0}),i.push({kind:"clamp",at:b})}}function Ia(t,e,a,s,l,k){const i=ke.s,o=ke.rim,n=ke.t;for(const[m,u,b,r]of[[a,l-i/2+o/2,i,o],[a,l+i/2-o/2,i,o],[a-i/2+o/2,l,o,i-2*o],[a+i/2-o/2,l,o,i-2*o]])t.box(e.frame,m,s+n/2,u,b,n,r,{bevel:0});t.box(e.lid,a,s+n*.35,l,i-2*o,n*.7,i-2*o,{bevel:0}),t.pipe(e.handle,[a-.1,s+n+.03,l],[a+.1,s+n+.03,l],.01,{seg:5});for(const m of[-1,1])t.box(e.handle,a+m*.1,s+n+.015,l,.015,.03,.015,{bevel:0});for(const[m,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(e.frame,a+m*(i/2-o/2),s+n+.004,l+u*(i/2-o/2),.02,.008,.02,{bevel:0});k.push({kind:"hatch",at:[a,s+n,l]})}function Ba(t,e,a,s,l,k){t.add(e.body,new Ye(.055,.055,.14,10),t.mtx(a,s+.02,l)),t.pipe(e.body,[a,s+.09,l],[a,s+.17,l],.012,{seg:6}),t.add(e.wheel,new Ze(.075,.011,5,14),t.mtx(a,s+.17,l,Math.PI/2,0,0)),k.push({kind:"valve",at:[a,s+.17,l]})}function Va(t,e,a){const s=[],l=Object.fromEntries(te.map(o=>[o[0],o[5]+(a?(a.under||0)+.006:0)])),k=Object.fromEntries(te.map(o=>[o[0],o]));for(const o of e.cables||[])La(t,e.keys,o.from,o.to,o.r,o.step,s);for(const o of e.handrails||[])Re(t,e.keys.rail,o.at[0],o.at[1],o.at[2],o.ax,o.len,s);const i=e.roofRails;if(i)for(const o of i.roofs){const[,n,m,u,b]=k[o],r=l[o],h=b-u>=m-n,[f,c,v,d]=h?[u,b,n,m]:[n,m,u,b];for(const x of[v+i.inset,d-i.inset])for(let _=f+i.step/2;_<c-i.len/2;_+=i.step){const[A,w]=h?[x,_]:[_,x];V&&A>V.x0-.5&&A<V.x1+.5&&w>V.z0-.5&&w<V.z1+.5||Re(t,e.keys.rail,A,r,w,h?"z":"x",i.len,s)}}for(const o of e.hatches||[])Ia(t,e.keys,o.at[0],o.roof?l[o.roof]:o.at[1],o.at[2],s);for(const o of e.valves||[])Ba(t,e.keys,o.at[0],o.at[1],o.at[2],s);return s}const Ua="drift.station/0",qa={wall:"thermal_paint",ceil:"anodized_panel",white:"thermal_paint:sun",wallDark:"anodized_panel",steelDark:"anodized_panel",steel:"anodized_panel:light",floor:"steel_tread",orange:"paint_worn_ochre",clothWarm:"mli_silver",cloth:"mli_silver",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",rubber:"cable_braid",copper:"steel_bare:copper",bronze:"steel_bare:bronze",weld:"steel_bare:weld",pad:"rubber:pad"},$a=[{id:"outer_hatch",at:[0,1.1,6.85],r:.6},{id:"rail_w",at:[-2.3,1.06,7.4],r:.5},{id:"rail_e",at:[2.3,1.06,7.4],r:.5}],ja={key:"wall",width:1.2,sizes:[2.4,1.2],gap:.03,minW:.3,roofs:["airlock","corridor","hab","comm","mind","big","gallery"],under:.025,underKey:"steelDark"},Ja={keys:{rail:"yellow",cable:"rubber",clamp:"steel",frame:"steelDark",lid:"wallDark",handle:"steel",body:"steelDark",wheel:"red"},cables:[{id:"hullE",from:[2.36,.97,7.4],to:[2.36,.97,22.9],r:.02,step:.5},{id:"hullW",from:[-2.36,.97,7.4],to:[-2.36,.97,22.9],r:.02,step:.5},{id:"evaE",from:[24.97,6.98,-31.2],to:[24.97,6.98,-16.8],r:.02,step:.5},{id:"evaS",from:[9.2,6.98,-31.37],to:[24.8,6.98,-31.37],r:.02,step:.5}],handrails:[{id:"hatchA",at:[12.5,6,-28.75],ax:"x",len:.8},{id:"hatchB",at:[20.5,6,-28.75],ax:"x",len:.8},{id:"service",at:[10.7,6,-22.2],ax:"x",len:.8}],roofRails:{roofs:["airlock","corridor","hab","comm","gallery"],step:3,len:1,inset:.35},hatches:[{id:"corridorN",roof:"corridor",at:[1.3,0,-20]},{id:"corridorS",roof:"corridor",at:[1.3,0,-34]},{id:"hab",roof:"hab",at:[6,0,-11]},{id:"gallery",roof:"gallery",at:[32.4,0,-24]},{id:"airlock",roof:"airlock",at:[0,0,3.5]}],valves:[{id:"pipeA",at:[-1.2,3.75,-10]},{id:"pipeB",at:[-1.2,3.75,-30]},{id:"facade",at:[-1.4,3.1,7.02]}]},Xa={cams:{deck:3,slope:3,rig:12,spot:12},views:[{id:"roof",x:0,y:7,z:-2,yaw:0,pitch:-.5,min:12}]},I={schema:Ua,materials:qa,touch:$a,sheathing:ja,details:Ja,gate:Xa};function Za({tier:t="desktop",base:e="",details:a=!0}={}){const{map:s,bad:l}=We(W,I);if(l.length)throw new Error("станция: "+l.join("; "));const k=t==="desktop"?"desktop":"phone",i=ya({tier:k,base:e,touch:(I.touch||[]).map(r=>[r.at[0],r.at[1],r.at[2],r.r])}),o=[...new Set(Object.values(s).map(r=>r.name))],n=i.levelMats(o);for(const r of Object.values(n)){const h=r.userData.mk;h&&h.uRoomMin&&(h.uRoomMin.value.set(-1e4,-1e4,-1e4),h.uRoomMax.value.set(1e4,1e4,1e4))}const m={};for(const[r,h]of Object.entries(wa(W,I)))m[r]=[h[0],new ae(h[1]).getHex()];Object.assign(m,ze(m));for(const r of Object.keys(ze(m)))n[r]=n[m[r.slice(9)][0]];const u=class extends ea{constructor(r={}){super({...r,tints:m})}};function b(){if(!I.sheathing)return null;const r=new u,h=Ha(r,I.sheathing,{tier:k}),f=I.details&&a?Va(r,I.details,I.sheathing):[],c=r.build(n,{shadows:!1});return c.userData.room="outside",c.name="hullSheets",{group:c,stat:h,details:f}}return{mk:i,mats:n,tints:m,Builder:u,dress:b,names:()=>o.slice(),ready:()=>i.ready(),tier:k}}export{I as STATION,Za as makeHull};
