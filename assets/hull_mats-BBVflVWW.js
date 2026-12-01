import{o as qe,J as Oe,t as Ee,x as Ge,f as W,b as G,K as Ue,c as $e,u as je,O as Je,C as Q,X as Xe,Y as ge,V as le,T as Qe,w as Ye,Z as Ke,_ as we,$ as Ze,a0 as Fe,a1 as ea,q as ye,M as be,j as De,k as se,a2 as he,E as aa,a3 as Le,a4 as ta}from"./index-Jitnu4SH.js";import{aS as ne,aE as q}from"./operator-B23TkcCq.js";const oa="drift.matlib/0",na="Библиотека материалов станции (ТЗ 29.11, docs/MATKIT.md, docs/MATERIALS.md). В файле комнаты - только имя или псевдоним. Поменял здесь - поменялось во всех комнатах.",ra={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"composite_layered",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},sa={thermal_paint:{class:"paint",set:"paint",tint:!0,color:"#8a877f",contrast:.24,ao:.3,rough:[.55,.75],metal:0,normal:.3,wear:{edge:.35,corner:.3,touch:.4,under:"aluminium"},core:"steel",variants:{sun:{color:"#959185"},shade:{color:"#838580"}}},mli_gold:{class:"metal",set:"mli_gold",tint:!0,color:"#c9a25a",rough:[.18,.4],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},mli_silver:{class:"metal",set:"mli_silver",tint:!0,color:"#c8ccd0",rough:[.15,.35],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},anodized_panel:{class:"metal",set:"alu",tint:!0,color:"#3c434b",rough:[.35,.5],metal:.8,normal:.4,wear:{edge:.4,corner:.3},core:"steel",variants:{light:{color:"#a7aeb6"}}},radiator_panel:{class:"paint",set:"alu",tint:!0,color:"#e3e4e0",contrast:.06,ao:.1,rough:[.3,.45],metal:0,normal:.3,wear:{edge:.25,under:"aluminium"},core:"steel"},solar_cell:{class:"metal",set:"solar",color:"#2b3e66",rough:[.08,.2],metal:.6,normal:.5,core:"solid"},truss_tube:{class:"paint",set:"paint",tint:!0,color:"#c9cbc6",contrast:.1,ao:.2,rough:[.5,.65],metal:0,normal:.15,wear:{edge:.55,corner:.4,touch:.5,under:"steel_bare"},core:"steel"},cable_braid:{class:"plain",set:"fabric",tint:!0,color:"#3a3b3e",rough:[.7,.85],metal:0,normal:.8,wear:{floor:.2},core:"copper"},glass_port:{class:"glass",color:"#6f8aa0",rough:[.02,.06],metal:0,core:"solid"},paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c3c6bf",contrast:.12,ao:.2,rough:[.6,.66],metal:0,normal:.15,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"primer"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#8e928d"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#579294",brand:"#84CBCD",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},primer:{class:"metal",set:"steel",tint:!0,color:"#8b9095",contrast:.3,rough:[.55,.7],metal:.25,normal:.4,wear:{corner:.4},core:"steel"},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.72,.86],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},composite_layered:{class:"plain",set:"plastic",tint:!0,color:"#7d817c",contrast:.35,rough:[.78,.9],metal:0,normal:.5,wear:{edge:.4,touch:.35},core:"fibre"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},ia={warm_living:{tint:[1.05,1,.93],env:.6,emerg:.12,note:"жилой отсек: тёплый, аварийные огни тлеют"},cold_service:{tint:[.95,1,1.06],env:.55,emerg:.12,note:"служебный: холодный"},emergency_red:{tint:[1.18,.82,.78],env:.55,emerg:1,note:"авария: красный свет в полную силу"}},la={hab_v1:"warm_living",hold_v1:"cold_service",shaft_v1:"cold_service"},ca={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},fibre:{color:"#8e9187",rough:.9,metal:0,pattern:"grain"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},F={schema:oa,note:na,aliases:ra,materials:sa,moods:ia,kitMood:la,cores:ca},ma=JSON.parse('{"paint":{"source":"https://ambientcg.com/view?id=Paint004","license":"CC0-1.0","credit":"ambientCG (Paint004), CC0","from":"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.7216,"files":[{"path":"mat/paint_512_c.webp","size":512,"kind":"c","bytes":1954,"sha256":"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{"path":"mat/paint_512_n.webp","size":512,"kind":"n","bytes":51638,"sha256":"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{"path":"mat/paint_512_orm.webp","size":512,"kind":"orm","bytes":79328,"sha256":"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{"path":"mat/paint_1024_c.webp","size":1024,"kind":"c","bytes":6134,"sha256":"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{"path":"mat/paint_1024_n.webp","size":1024,"kind":"n","bytes":244270,"sha256":"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{"path":"mat/paint_1024_orm.webp","size":1024,"kind":"orm","bytes":291056,"sha256":"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},"steel":{"source":"https://ambientcg.com/view?id=Metal009","license":"CC0-1.0","credit":"ambientCG (Metal009), CC0","from":"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2976,"files":[{"path":"mat/steel_512_c.webp","size":512,"kind":"c","bytes":15272,"sha256":"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{"path":"mat/steel_512_n.webp","size":512,"kind":"n","bytes":3058,"sha256":"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{"path":"mat/steel_512_orm.webp","size":512,"kind":"orm","bytes":32378,"sha256":"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{"path":"mat/steel_1024_c.webp","size":1024,"kind":"c","bytes":54110,"sha256":"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{"path":"mat/steel_1024_n.webp","size":1024,"kind":"n","bytes":52266,"sha256":"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{"path":"mat/steel_1024_orm.webp","size":1024,"kind":"orm","bytes":116954,"sha256":"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},"tread":{"source":"https://ambientcg.com/view?id=DiamondPlate001","license":"CC0-1.0","credit":"ambientCG (DiamondPlate001), CC0","from":"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2064,"files":[{"path":"mat/tread_512_c.webp","size":512,"kind":"c","bytes":24566,"sha256":"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{"path":"mat/tread_512_n.webp","size":512,"kind":"n","bytes":60100,"sha256":"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{"path":"mat/tread_512_orm.webp","size":512,"kind":"orm","bytes":104578,"sha256":"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{"path":"mat/tread_1024_c.webp","size":1024,"kind":"c","bytes":72022,"sha256":"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{"path":"mat/tread_1024_n.webp","size":1024,"kind":"n","bytes":276818,"sha256":"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{"path":"mat/tread_1024_orm.webp","size":1024,"kind":"orm","bytes":316304,"sha256":"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},"alu":{"source":"https://ambientcg.com/view?id=Metal032","license":"CC0-1.0","credit":"ambientCG (Metal032), CC0","from":"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2424,"files":[{"path":"mat/alu_512_c.webp","size":512,"kind":"c","bytes":1754,"sha256":"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{"path":"mat/alu_512_n.webp","size":512,"kind":"n","bytes":548,"sha256":"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{"path":"mat/alu_512_orm.webp","size":512,"kind":"orm","bytes":2542,"sha256":"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{"path":"mat/alu_1024_c.webp","size":1024,"kind":"c","bytes":15470,"sha256":"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{"path":"mat/alu_1024_n.webp","size":1024,"kind":"n","bytes":1948,"sha256":"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{"path":"mat/alu_1024_orm.webp","size":1024,"kind":"orm","bytes":11818,"sha256":"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},"plastic":{"source":"https://ambientcg.com/view?id=Plastic010","license":"CC0-1.0","credit":"ambientCG (Plastic010), CC0","from":"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.3813,"files":[{"path":"mat/plastic_512_c.webp","size":512,"kind":"c","bytes":716,"sha256":"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{"path":"mat/plastic_512_n.webp","size":512,"kind":"n","bytes":720,"sha256":"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{"path":"mat/plastic_512_orm.webp","size":512,"kind":"orm","bytes":20420,"sha256":"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{"path":"mat/plastic_1024_c.webp","size":1024,"kind":"c","bytes":2572,"sha256":"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{"path":"mat/plastic_1024_n.webp","size":1024,"kind":"n","bytes":4656,"sha256":"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{"path":"mat/plastic_1024_orm.webp","size":1024,"kind":"orm","bytes":88034,"sha256":"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},"fabric":{"source":"https://ambientcg.com/view?id=Fabric045","license":"CC0-1.0","credit":"ambientCG (Fabric045), CC0","from":"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.6,"mean":0.5477,"files":[{"path":"mat/fabric_512_c.webp","size":512,"kind":"c","bytes":77034,"sha256":"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{"path":"mat/fabric_512_n.webp","size":512,"kind":"n","bytes":156840,"sha256":"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{"path":"mat/fabric_512_orm.webp","size":512,"kind":"orm","bytes":51314,"sha256":"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{"path":"mat/fabric_1024_c.webp","size":1024,"kind":"c","bytes":305958,"sha256":"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{"path":"mat/fabric_1024_n.webp","size":1024,"kind":"n","bytes":648394,"sha256":"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{"path":"mat/fabric_1024_orm.webp","size":1024,"kind":"orm","bytes":186704,"sha256":"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},"wood":{"source":"https://ambientcg.com/view?id=Wood049","license":"CC0-1.0","credit":"ambientCG (Wood049), CC0","from":"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1.2,"mean":0.1375,"files":[{"path":"mat/wood_512_c.webp","size":512,"kind":"c","bytes":37248,"sha256":"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{"path":"mat/wood_512_n.webp","size":512,"kind":"n","bytes":52082,"sha256":"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{"path":"mat/wood_512_orm.webp","size":512,"kind":"orm","bytes":58066,"sha256":"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{"path":"mat/wood_1024_c.webp","size":1024,"kind":"c","bytes":128480,"sha256":"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{"path":"mat/wood_1024_n.webp","size":1024,"kind":"n","bytes":245894,"sha256":"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{"path":"mat/wood_1024_orm.webp","size":1024,"kind":"orm","bytes":315146,"sha256":"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},"rubber":{"source":"https://ambientcg.com/view?id=Rubber004","license":"CC0-1.0","credit":"ambientCG (Rubber004), CC0","from":"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.0248,"files":[{"path":"mat/rubber_512_c.webp","size":512,"kind":"c","bytes":51756,"sha256":"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{"path":"mat/rubber_512_n.webp","size":512,"kind":"n","bytes":106114,"sha256":"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{"path":"mat/rubber_512_orm.webp","size":512,"kind":"orm","bytes":54540,"sha256":"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{"path":"mat/rubber_1024_c.webp","size":1024,"kind":"c","bytes":217106,"sha256":"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{"path":"mat/rubber_1024_n.webp","size":1024,"kind":"n","bytes":565042,"sha256":"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{"path":"mat/rubber_1024_orm.webp","size":1024,"kind":"orm","bytes":366618,"sha256":"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]},"mli_gold":{"source":"https://ambientcg.com/view?id=Foil002","license":"CC0-1.0","credit":"ambientCG (Foil002), CC0","from":"Foil002 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.6955,"files":[{"path":"mat/mli_gold_512_c.webp","size":512,"kind":"c","bytes":718,"sha256":"9b87acb6a3d27693e69eb9b78fbfcc63beb2d94035f14b38abd4530d97cfc0a9"},{"path":"mat/mli_gold_512_n.webp","size":512,"kind":"n","bytes":126508,"sha256":"71c630e41c6881bf6591cb4e636f2c0a574e8ed71a58d4e701dbbb92db80201c"},{"path":"mat/mli_gold_512_orm.webp","size":512,"kind":"orm","bytes":13196,"sha256":"42a30d506a6f8886c1a44b479a0a45921971a686057b339db055346d72748dde"},{"path":"mat/mli_gold_1024_c.webp","size":1024,"kind":"c","bytes":3778,"sha256":"b750b8005934b65a4476cea8c1cd5bae54dcbb0bb38eef901bda9bae427ac11b"},{"path":"mat/mli_gold_1024_n.webp","size":1024,"kind":"n","bytes":442852,"sha256":"2f7aab47dbdde2f933bb8f7f215fe6285677dbfb5377376be38a9e615bacbdd6"},{"path":"mat/mli_gold_1024_orm.webp","size":1024,"kind":"orm","bytes":52352,"sha256":"6b4a54b89f15bdc2b2f116e3b59c6284c420aa3076ad99df58a20931ab5b05aa"}]},"mli_silver":{"source":"https://ambientcg.com/view?id=Foil003","license":"CC0-1.0","credit":"ambientCG (Foil003), CC0","from":"Foil003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.2141,"files":[{"path":"mat/mli_silver_512_c.webp","size":512,"kind":"c","bytes":1682,"sha256":"a5ce04515eb5dcc822f97ed4498c3f4653b4187415266f25b6f0c56e5f479cf6"},{"path":"mat/mli_silver_512_n.webp","size":512,"kind":"n","bytes":73934,"sha256":"0500578168f69e562cf769eb187267defdf2f6408e5c7a0456c3c617a5e29f14"},{"path":"mat/mli_silver_512_orm.webp","size":512,"kind":"orm","bytes":4550,"sha256":"7479769b782f269e4e1b77d64697d9a7a272631b9b18b4adf196d6ac4c82b22a"},{"path":"mat/mli_silver_1024_c.webp","size":1024,"kind":"c","bytes":12828,"sha256":"d341ee0ddd022a871845638b1316d149c1363a0c2709746252467407b7c7aeb6"},{"path":"mat/mli_silver_1024_n.webp","size":1024,"kind":"n","bytes":260462,"sha256":"021c4f389644a1b55d704016ffb4f2148608d11da2ab5e0cbd2cfd342e1f55cc"},{"path":"mat/mli_silver_1024_orm.webp","size":1024,"kind":"orm","bytes":23644,"sha256":"0334810717f52d823370067ff5e4d5c2f2799173117f0a10f886a847c951c8ca"}]},"solar":{"source":"https://ambientcg.com/view?id=SolarPanel003","license":"CC0-1.0","credit":"ambientCG (SolarPanel003), CC0","from":"SolarPanel003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.0544,"files":[{"path":"mat/solar_512_c.webp","size":512,"kind":"c","bytes":56536,"sha256":"29f4685afb087cbf000ff7c8e43b5d2fca7539ab33ca2eb92963f3a891300394"},{"path":"mat/solar_512_n.webp","size":512,"kind":"n","bytes":5368,"sha256":"84dcf2ffa7e0f15ed0dae7d49686518c7078c28e77ac6c9ffbe8cdcf244aad88"},{"path":"mat/solar_512_orm.webp","size":512,"kind":"orm","bytes":32668,"sha256":"35f28b66901718fc0c44b0d23a4f7a331ee6ec3a3aa805c8c41906107d3febc2"},{"path":"mat/solar_1024_c.webp","size":1024,"kind":"c","bytes":170740,"sha256":"e7679c651ec8e4db48c091f50421f61da123cd766d2e530e95087019267b1de0"},{"path":"mat/solar_1024_n.webp","size":1024,"kind":"n","bytes":22136,"sha256":"f4a8147add53a04a886f7bee812acb1dc3766d50a09c26bd3d02b7a9c8119417"},{"path":"mat/solar_1024_orm.webp","size":1024,"kind":"orm","bytes":92570,"sha256":"325fedc06a6f42eca5506fa091ff8c0ebebf4652eca47ccef461461d52d4053c"}]}}'),Be={sets:ma},ce=(t,e)=>!!t&&Object.prototype.hasOwnProperty.call(t,e);function X(t,e){if(!e||typeof e!="string")return null;let a=e,n=0;for(;ce(t.aliases,a)&&n++<4;)a=t.aliases[a];const[l,m="",r]=a.split(":");if(r!==void 0||!ce(t.materials,l))return null;const o=t.materials[l];if(m&&!ce(o.variants,m))return null;const c=m?{...o,...o.variants[m]}:{...o};return delete c.variants,{key:e,name:l,variant:m,def:c}}const U=16,We=["scorch","weld_seam","drag_marks","dust_settled","plain_frost","frost_lattice","walk_path","condensate_streak","breach_sweep"],fa=["factory","watch","after"],$=6,da=8,ve=8,ka={none:0,scratch:1,grain:2,fibre:3,pores:4},ua=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,ba=`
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
`,ha=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform float uMkAOk; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${ve}];
uniform int uMkGlowN; uniform vec4 uMkGlP[${$}]; uniform vec3 uMkGlD[${$}]; uniform vec3 uMkGlC[${$}];      // свет излучателей (glow.js)
uniform vec4 uMkTr[${U}]; uniform vec4 uMkTrB[${U}]; uniform vec4 uMkTrC[${U}]; uniform float uMkDust;
#ifdef MK_FOG
// пар у пола (state.air.fog): k, h (м), -, время; область по плану x0, z0, x1, z1; цвет; глаз в плоских координатах
uniform vec4 uMkFog; uniform vec4 uMkFogB; uniform vec3 uMkFogC; uniform vec3 uMkEye;
float mkBoxSoft(vec2 p, vec4 b) { vec2 d = max(b.xy - p, p - b.zw); return 1.0 - smoothstep(-0.35, 0.35, max(d.x, d.y)); }
#endif
#ifdef MK_VOL
uniform highp sampler3D uMkVol; uniform vec3 uMkVolS; uniform vec4 uMkVolK; uniform vec3 uMkVolB0[MK_VOLN]; uniform vec3 uMkVolB1[MK_VOLN];      // запечённые следы по площади (state.js bakeVolume)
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
`,pa=`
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
  for (int i = 0; i < ${ve}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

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
  bool mkInV = false;      // объём читается только в коробках следов по площади (state.js bakeVolume boxes)
  for (int i = 0; i < MK_VOLN; i++) if (all(greaterThanEqual(vMkR, uMkVolB0[i])) && all(lessThanEqual(vMkR, uMkVolB1[i]))) { mkInV = true; break; }
  if (mkInV) {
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
`,Ma=`
  {
    vec3 gIrr = vec3(0.0), gn = normalize(vMkN);
    for (int i = 0; i < ${$}; i++) {
      if (i >= uMkGlowN) break;
      vec3 L = uMkGlP[i].xyz - vMkR; float d2 = dot(L, L);
      if (d2 > 9.0) continue;
      vec3 l = L * inversesqrt(max(d2, 1e-4));
      // обёрнутый косинус: экран лежит в плоскости стены, и стена вокруг него иначе не получала бы ничего (ореол на панелях)
      float nl = clamp((dot(gn, l) + 0.35) / 1.35, 0.0, 1.0), el = 0.3 + 0.7 * max(dot(-l, uMkGlD[i]), 0.0), s = uMkGlP[i].w;
      gIrr += uMkGlC[i] * nl * el / (d2 + s * s) * (1.0 - smoothstep(4.0, 9.0, d2));
    }
    reflectedLight.directDiffuse += gIrr * BRDF_Lambert(diffuseColor.rgb);
  }`;function va(t,e){Object.assign(t.uniforms,e.userData.mk),t.vertexShader=ua+t.vertexShader.replace("#include <worldpos_vertex>",ba),t.fragmentShader=ha+t.fragmentShader.replace("#include <map_fragment>",pa).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
`+Ma).replace("#include <opaque_fragment>",xa+`
#include <opaque_fragment>`)}const xa=`
#ifdef MK_FOG
  {
    vec3 e = uMkEye, p = vMkR;
    // вне области пара (и точка, и середина луча) - ничего не считаем: на большей части комнаты пара нет
    float bm = max(mkBoxSoft(p.xz, uMkFogB), 0.7 * mkBoxSoft(mix(e.xz, p.xz, 0.5), uMkFogB));
    if (bm > 0.001) {
    float L = distance(p, e), h = max(uMkFog.y, 0.05);
    float y0 = max(e.y, 0.0), y1 = max(p.y, 0.0);
    float I = abs(y1 - y0) > 1e-3 ? h * (exp(-y0 / h) - exp(-y1 / h)) / (y1 - y0) : exp(-y0 / h);
    // ползёт: шум материала (уже посчитан) и две медленные волны по плану - без своего шума на точку (цена, сторож mat_cost)
    float cr = 0.6 + 0.35 * mkN1 + 0.3 * sin(p.x * 1.7 + uMkFog.w * 0.21) * sin(p.z * 1.3 - uMkFog.w * 0.16);
    float amt = clamp(1.0 - exp(-3.0 * uMkFog.x * I * L * bm * cr), 0.0, 0.85);
    vec3 irr = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / max(diffuseColor.rgb, vec3(0.04));
    // освещённость в three уже поделена на pi: x3 возвращает порядок; базовый тон - пар виден и в тени, но тускло
    vec3 fc = uMkFogC * (clamp(dot(irr, vec3(0.3333)), 0.0, 1.0) * 3.0 * 3.14159 * 0.35 + 0.05);
    outgoingLight = mix(outgoingLight, fc, amt);
    }
  }
#endif`;function _a(t){return"mk1:"+Object.keys(t).sort().map(e=>t[e]===""?e:e+"="+t[e]).join(",")}const ga={c:()=>me([204,204,204,255],!0),n:()=>me([128,128,255,255],!1),orm:()=>me([255,140,0,255],!1)};function me(t,e){const a=new qe(new Uint8Array(t),1,1,Oe);return a.colorSpace=e?Ee:Ge,a.needsUpdate=!0,a}function wa(t,e){const a=t&&t.moods||{},n=t&&t.kitMood&&t.kitMood[e]||"warm_living";return{name:n,...a[n]||{tint:[1.05,1,.93],env:1,emerg:.12}}}const ya="watch";function xe(t,e){const a=e.on||{},n=Object.keys(a);if(n.length!==1)return"on: нужна ровно одна цель (деталь, проём, пол, потолок или стена)";const l=t.G||.5,[m,r,o]=t.size,c=e.span||[1,1],[s]=n,f=a[s],h=(d,b,u)=>Number.isInteger(d)&&d>=0&&d+b<=u+1e-6;if(s==="prefab"){const d=[1/0,1/0,1/0,-1/0,-1/0,-1/0],b=(k,x)=>{for(let _=0;_<3;_++)d[_]=Math.min(d[_],k[_]),d[_+3]=Math.max(d[_+3],x[_])};let u=null,i=0,M=!1;for(const k of t.statics)k.prefab===f&&k.kind!=="glass"&&b([k.x0,k.y0,k.z0],[k.x1,k.y1,k.z1]);for(const k of t.hatches||[])k.id===f&&(b([k.x0,-.02,k.z0],[k.x1,.02,k.z1]),M=!0);for(const k of t.parts)if(k.prefab===f){const x=Math.hypot(k.h[0],k.h[2]),_=k.yaw||0,w=_?x:k.h[0],y=_?x:k.h[2];b([k.p[0]-w,k.p[1]-k.h[1],k.p[2]-y],[k.p[0]+w,k.p[1]+k.h[1],k.p[2]+y]),u=k.id,i++}return d[3]>d[0]?{box:d,part:i===1?u:null,parts:i,hatch:M}:`prefab ${f}: в комнате нет`}if(s==="portal"){const d=t.portals.find(M=>M.id===f);if(!d)return`portal ${f}: в комнате нет`;const b=d.y0||0,u=.06;return{box:{W:[0,b,d.a0,u,d.y1,d.a1],E:[m-u,b,d.a0,m,d.y1,d.a1],S:[d.a0,b,0,d.a1,d.y1,u],N:[d.a0,b,o-u,d.a1,d.y1,o]}[d.side],wall:d.side}}if(s==="floor"||s==="ceiling"){if(!Array.isArray(f)||f.length!==2)return`${s}: [i, k]`;let[d,b]=f,[u,i]=c;if(e.to){const[k,x]=e.to;u=Math.abs(k-d)+1,i=Math.abs(x-b)+1,d=Math.min(d,k),b=Math.min(b,x)}if(!h(d,u,m/l)||!h(b,i,o/l))return`${s} ${JSON.stringify(f)}: вне комнаты`;const M=s==="floor"?0:r;return{box:[d*l,M-.06,b*l,(d+u)*l,M+.12,(b+i)*l],floor:s==="floor"}}if(s==="wall"){if(!f||!"WESN".includes(f.side)||!Array.isArray(f.at))return"цель на стене: сторона и клетка [по длине, по высоте]";const d="WE".includes(f.side)?o:m,[b,u]=f.at,[i,M]=c;if(!h(b,i,d/l)||!h(u,M,r/l))return`стена ${JSON.stringify(f)}: клетка за пределами`;const k=b*l,x=(b+i)*l,_=u*l,w=(u+M)*l,y=.08;return{box:{W:[0,_,k,y,w,x],E:[m-y,_,k,m,w,x],S:[k,_,0,x,w,y],N:[k,_,o-y,x,w,o]}[f.side],wall:f.side}}return`on: непонятная цель ${s}`}const Ve=["dust_settled","plain_frost","condensate_streak","walk_path","breach_sweep"];function Aa(t={},e=null,{areaInLoop:a=!1}={}){const n=Array.from({length:U},()=>new W(0,-100,0,0)),l=Array.from({length:U},()=>new W(-1,1,0,0)),m=Array.from({length:U},()=>new W(0,0,0,0));let r=0;const o=new Set;for(const c of t.traces||[]){const s=We.indexOf(c.kind);if(s<0||r>=U||!e||!a&&Ve.includes(c.kind))continue;const f=xe(e,c);if(typeof f=="string")continue;const[h,d,b,u,i,M]=f.box,k=c.dir||[1,0],x=Math.hypot(k[0],k[1]),_=(u-h)/2,w=(i-d)/2,y=(M-b)/2;n[r].set((h+u)/2,(d+i)/2,(b+M)/2,Math.max(_,w,y)),l[r].set(s,x?k[0]/x:0,x?k[1]/x:0,c.strength),m[r].set(_,w,y,fa.indexOf(c.age||ya)),r++,o.add(c.kind)}return{uMkTr:{value:n},uMkTrB:{value:l},uMkTrC:{value:m},uMkDust:{value:t.dust??0},count:r,kinds:[...o]}}function za(t={},e=null,{step:a=.125}={}){const n=(t.traces||[]).filter(i=>Ve.includes(i.kind));if(!n.length||!e)return null;const[l,m,r]=e.size,o=Math.ceil(l/a)+1,c=Math.ceil(m/a)+1,s=Math.ceil(r/a)+1,f=new Uint8Array(o*c*s*4);let h=0,d=[0,1];const b=[],u=(i,M)=>Math.max(0,Math.min(1,i/M));for(const i of n){const M=xe(e,i);if(typeof M=="string")continue;const[k,x,_,w,y,R]=M.box,E=(k+w)/2,A=(x+y)/2,g=(_+R)/2,p=[(w-k)/2,(y-x)/2,(R-_)/2];if(b.push(i.kind==="dust_settled"&&p[1]>.3?[k,A+p[1]*.4,_,w,y,R]:[k,x,_,w,y,R]),i.kind==="condensate_streak"&&(h=Math.max(h,i.strength)),i.kind==="breach_sweep"&&i.dir){const O=Math.hypot(i.dir[0],i.dir[1])||1;d=[i.dir[0]/O,i.dir[1]/O]}const v=Math.max(0,Math.floor((k-.02)/a)),C=Math.min(o-1,Math.ceil((w+.02)/a)),T=Math.max(0,Math.floor((x-.02)/a)),z=Math.min(c-1,Math.ceil((y+.02)/a)),N=Math.max(0,Math.floor((_-.02)/a)),S=Math.min(s-1,Math.ceil((R+.02)/a));for(let O=N;O<=S;O++)for(let P=T;P<=z;P++)for(let V=v;V<=C;V++){const ee=[V*a,P*a,O*a],K=[ee[0]-E,ee[1]-A,ee[2]-g];let I=1e9;for(let L=0;L<3;L++)Math.abs(K[L])>p[L]+a?I=-1:p[L]>.15&&(I=Math.min(I,p[L]-Math.abs(K[L])));if(I<0)continue;const D=I>1e8?1:u(I+a*.5,.12),_e=((O*c+P)*o+V)*4,ae=(L,te)=>{f[_e+L]=Math.max(f[_e+L],Math.round(255*Math.max(0,Math.min(1,te))))};if(i.kind==="plain_frost")ae(0,i.strength*D);else if(i.kind==="dust_settled")p[1]>.3&&K[1]<p[1]*.4||ae(1,i.strength*D);else if(i.kind==="condensate_streak")ae(2,p[1]-K[1]<=2*p[1]?1-(p[1]-K[1])/(2*p[1]):0);else if(i.kind==="walk_path")ae(3,.5*i.strength*D);else if(i.kind==="breach_sweep"){const L=(K[0]*d[0]+K[2]*d[1])/Math.max(Math.abs(d[0])*p[0]+Math.abs(d[1])*p[2],.01),te=Math.min(1,Math.max(0,(L+1)/2));ae(3,.5+.5*i.strength*D*te*te*(3-2*te))}}}return{data:f,nx:o,ny:c,nz:s,step:a,wetK:h,bdir:d,boxes:b.slice(0,da),kinds:[...new Set(n.map(i=>i.kind))]}}const Ae={phone:{size:512,tri:!1,aniso:2,bolt:"quad",shadowLamps:2},desktop:{size:1024,tri:!0,aniso:8,bolt:"quad",shadowLamps:2},high:{size:1024,tri:!0,aniso:16,bolt:"quad",shadowLamps:2},cine:{size:1024,tri:!0,aniso:16,bolt:"solid",shadowLamps:3}},fe=t=>new Q(t),de=new Map,pe=new Set;function ke(t,e,a,n,l){const m=`${e}:${a}:${n}`;if(de.has(m))return de.get(m);const r=Be.sets[e],o=r&&r.files.find(s=>s.size===a&&s.kind===n),c={value:ga[n]()};if(o&&typeof Image<"u"){const s=new Promise(f=>{const h=new Image;h.decoding="async",h.onload=()=>{const d=new Qe(h);d.colorSpace=n==="c"?Ee:Ge,d.wrapS=d.wrapT=Ye,d.anisotropy=l,d.needsUpdate=!0;const b=c.value;c.value=d,b.dispose(),f(!0)},h.onerror=()=>f(!1),h.src=t+o.path});pe.add(s),s.then(()=>pe.delete(s))}return de.set(m,c),c}function Ca({tier:t="desktop",size:e=null,touch:a=[],base:n="",kit:l="",state:m=null,room:r=null,heavy:o=!1}={}){const c=Ae[t]||Ae.desktop,s={uRoomMin:{value:new G(0,0,0)},uRoomMax:{value:e?new G(...e):new G(1e3,1e3,1e3)}},f={value:Array.from({length:ve},(p,v)=>a[v]?new W(a[v][0],a[v][1],a[v][2],a[v][3]||.35):new W(0,-100,0,0))},h={value:0},{count:d,kinds:b,...u}=Aa(m||{},r,{areaInLoop:o});u.uMkGlowN={value:0},u.uMkGlP={value:Array.from({length:$},()=>new W)},u.uMkGlD={value:Array.from({length:$},()=>new G(0,0,1))},u.uMkGlC={value:Array.from({length:$},()=>new G)};const i=o?Object.fromEntries([["MK_TRACES",String(U)],...We.map(p=>["MK_K_"+p.toUpperCase(),""])]):d?Object.fromEntries([["MK_TRACES",String(d)],...b.map(p=>["MK_K_"+p.toUpperCase(),""])]):{},M=o?null:za(m||{},r,{step:t==="phone"?.25:.125});let k=null;if(M){k=new Ue(M.data,M.nx,M.ny,M.nz),k.format=Oe,k.type=$e,k.minFilter=k.magFilter=je,k.wrapS=k.wrapT=k.wrapR=Je,k.unpackAlignment=1,k.needsUpdate=!0,i.MK_VOL="";for(const p of M.kinds)i["MK_V_"+p.toUpperCase()]="";u.uMkVol={value:k},u.uMkVolS={value:new G((M.nx-1)*M.step,(M.ny-1)*M.step,(M.nz-1)*M.step)},u.uMkVolK={value:new W(M.wetK,M.bdir[0],M.bdir[1],0)},i.MK_VOLN=String(M.boxes.length),u.uMkVolB0={value:M.boxes.map(p=>new G(p[0]-.15,p[1]-.15,p[2]-.15))},u.uMkVolB1={value:M.boxes.map(p=>new G(p[3]+.15,p[4]+.15,p[5]+.15))}}const x=m&&m.air&&m.air.fog&&r?m.air.fog:null,_=x?xe(r,{on:x.on,to:x.to,span:x.span}):null;if(_&&typeof _!="string"){const[p,,v,C,,T]=_.box;i.MK_FOG="",u.uMkFog={value:new W(x.k??.5,x.h??.35,0,0)},u.uMkFogB={value:new W(p,v,C,T)},u.uMkFogC={value:new Q(x.color||"#b9c6d2").convertSRGBToLinear()},u.uMkEye={value:new G(p,1.2,v)}}const w=new Map,y=[];function R(p,{flat:v=!1,cut:C=!1,vertex:T=!1}={}){const z=p.def;if(z.class==="glow"){const D=Xe(z.color,z.power);return D.userData.mkName=p.name,D}if(z.class==="glass"){const D=new ge({color:z.color,roughness:z.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return D.userData.mkName=p.name,D}const N=Be.sets[z.set],S=F.cores[z.core],O=z.wear&&z.wear.under?X(F,z.wear.under).def:null,P={};z.class==="paint"&&(P.MK_PAINT=""),v&&(P.MK_FLAT=""),C&&(P.MK_CUT=""),c.tri&&(P.MK_TRI=""),Object.assign(P,i);const V=z.wear||{},ee={uMkC:ke(n,z.set,c.size,"c",c.aniso),uMkN:ke(n,z.set,c.size,"n",c.aniso),uMkORM:ke(n,z.set,c.size,"orm",c.aniso),uMkTile:{value:N.tile},uMkColor:{value:fe(z.color)},uMkRough:{value:new le(z.rough[0],z.rough[1])},uMkMetal:{value:z.metal},uMkNormal:{value:z.normal??1},uMkTint:{value:z.tint?1:0},uMkMean:{value:N.mean||.6},uMkContrast:{value:z.contrast??.6},uMkAOk:{value:z.ao??1},uMkWear:{value:new W(V.edge||0,V.floor||0,V.corner||0,V.touch||0)},uMkUnder:{value:fe(O?O.color:"#000000")},uMkUnderRM:{value:new le(O?O.rough[0]:.5,O?O.metal:0)},uMkCore:{value:S.color?fe(S.color):new Q(0,0,0)},uMkCoreRM:{value:new le(S.rough,S.metal)},uMkCorePat:{value:ka[S.pattern]||0},uRoomMin:s.uRoomMin,uRoomMax:s.uRoomMax,uMkTouch:f,uMkOff:h,...u},K=new ge({color:16777215,roughness:1,metalness:1,vertexColors:T});K.defines=P,K.userData.mk=ee,K.userData.mkName=p.name,K.userData.mkKey=p.key,K.onBeforeCompile=D=>va(D,K);const I=_a(P);return K.customProgramCacheKey=()=>I,y.push(K),K}function E(p,{cut:v=!1,vertex:C=!1}={}){const T=(v?"cut|":"body|")+(C?"v|":"")+p;if(w.has(T))return w.get(T);const z=X(F,p);if(!z)throw new Error("matkit: нет материала "+p);const N=R(z,{cut:v&&z.def.class!=="glow"&&z.def.class!=="glass",vertex:C&&z.def.class!=="glow"&&z.def.class!=="glass"});return w.set(T,N),N}const A={};for(const p of[...Object.keys(F.aliases),...Object.keys(F.materials)]){const v=X(F,p);v&&v.def.class!=="glow"&&(A[p]=["mk_"+v.name,new Q(v.def.color).getHex()])}for(const[p,v]of Object.entries(F.materials))for(const C of Object.keys(v.variants||{})){const T=X(F,p+":"+C);T.def.class!=="glow"&&(A[p+":"+C]=["mk_"+p,new Q(T.def.color).getHex()])}function g(p=null){const v={};for(const C of p||Object.keys(F.materials)){const T=X(F,C);T.def.class!=="glow"&&(v["mk_"+C]=R(T,{flat:!0,vertex:T.def.class!=="glass"}))}return v}return{tier:t,cfg:c,material:E,tints:A,levelMats:g,mood:wa(F,l),state:m||{},traceN:d,ready:()=>Promise.all([...pe]),setOff(p){h.value=p?1:0},fog:!!u.uMkFog,airFrame(p,v){u.uMkFog&&p&&(u.uMkEye.value.set(p[0],p[1],p[2]),u.uMkFog.value.w=v)},setGlow(p){const v=(p||[]).slice(0,$);return u.uMkGlowN.value=v.length,v.forEach((C,T)=>{u.uMkGlP.value[T].set(C.p[0],C.p[1],C.p[2],C.size),u.uMkGlD.value[T].set(...C.n),u.uMkGlC.value[T].set(...C.c)}),v.length},glowCount:()=>u.uMkGlowN.value,names:()=>[...w.keys()],dispose(){for(const p of y)p.dispose();k&&k.dispose()}}}const ze="drift.station/0";function Ie(t,e){const a={},n=[];(!e||e.schema!==ze)&&n.push(`схема: ждём ${ze}`);for(const[s,f]of Object.entries(e&&e.materials||{})){const h=X(t,f);h?h.def.class==="glow"?n.push(`${s}: ${f} светится - огни корпуса не здесь (этап 3)`):a[s]=h:n.push(`${s}: нет в библиотеке ${f}`)}const l=e&&e.sheathing;l&&((!["wall","ceil","floor"].includes(l.key)||!(e.materials||{})[l.key])&&n.push("обшивка: ключ листа - стена, потолок или пол, и он есть в таблице материалов"),l.width>=.3&&l.width<=3||n.push("обшивка: ширина ряда 0,3..3 м"),(!Array.isArray(l.sizes)||!l.sizes.length||!l.sizes.every(s=>s>=.3&&s<=4))&&n.push("обшивка: длины листов 0,3..4 м"),l.gap>0&&l.gap<=.05||n.push("обшивка: шов 0..0,05 м"),l.minW>0&&l.minW<=l.width||n.push("обшивка: наименьший лист от 0 до ширины ряда"),(!Array.isArray(l.roofs)||!l.roofs.length)&&n.push("обшивка: список крыш кольца пуст"),l.under&&!(l.under<=.05&&(e.materials||{})[l.underKey])&&n.push("обшивка: подложка до 0,05 м, её ключ - из таблицы материалов"));const m=e&&e.details,r=s=>Array.isArray(s)&&s.length===3&&s.every(Number.isFinite);if(m){for(const s of["rail","cable","clamp","frame","lid","handle","body","wheel"])m.keys&&(e.materials||{})[m.keys[s]]||n.push(`детали: ключ детали ${s} не из таблицы материалов`);for(const s of m.cables||[])(!r(s.from)||!r(s.to)||!(s.r>0&&s.r<=.1)||!(s.step>=.2))&&n.push(`детали: трасса ${s.id} - концы, радиус до 0,1 м, шаг хомутов от 0,2 м`);for(const s of[...m.handrails||[],...m.hatches||[],...m.valves||[]])r(s.at)||n.push(`детали: ${s.id} - место из трёх чисел`)}const o=e&&e.units;if(o)for(const s of["mli","strap","block","fin","tank","tankAlt","band","pipe","radiator","frame","strut","feed"])(e.materials||{})[o[s]]||n.push(`агрегаты: ключ ${s} не из таблицы материалов`);const c=e&&e.gate;if(c)for(const[s,f]of Object.entries(c.cams||{}))Number.isInteger(f)&&f>=1||n.push(`ворота: порог вида ${s} - целое от 1`);for(const[s,f]of(e&&e.touch||[]).entries())(!Array.isArray(f.at)||f.at.length!==3||!f.at.every(Number.isFinite))&&n.push(`touch[${s}].at: [x, y, z]`),f.r>0&&f.r<=2||n.push(`touch[${s}].r: 0..2 м`);return{map:a,bad:n}}function Ra(t,e){const{map:a}=Ie(t,e),n={};for(const[l,m]of Object.entries(a))n[l]=["mk_"+m.name,m.def.color];return n}const He={plate:.04,windowK:.25};function j(t,e,a,n=0,l=0){const m=new Fe,r=Math.max(0,Math.min(a,t/2-1e-4,e/2-1e-4)),o=n-t/2,c=l-e/2;return m.moveTo(o+r,c),m.lineTo(o+t-r,c),m.quadraticCurveTo(o+t,c,o+t,c+r),m.lineTo(o+t,c+e-r),m.quadraticCurveTo(o+t,c+e,o+t-r,c+e),m.lineTo(o+r,c+e),m.quadraticCurveTo(o,c+e,o,c+e-r),m.lineTo(o,c+r),m.quadraticCurveTo(o,c,o+r,c),m.userData={r},m}const Ta=Math.PI/5,Na=(t,e)=>e>1?ea(t,Ta):t;function Sa(t,e,{band:a=.09,depth:n=.07,seg:l=6,r:m=null}={}){const r=m===null?Math.max(He.windowK*e,.08):m,o=j(t+2*a,e+2*a,r+a*.8),c=j(t,e,r);o.holes.push(c);const s=Na(new we(o,{depth:n,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:l>3?3:1,curveSegments:l}),l),f=j(t+.02,e+.02,r+.01),h=j(t-.02,e-.02,Math.max(.01,r-.01));f.holes.push(h);const d=new we(f,{depth:n+.012,bevelEnabled:!1,curveSegments:l}),b=new Ze((()=>{const k=new Fe;return k.moveTo(-t/2,-e/2),k.lineTo(t/2,-e/2),k.lineTo(t/2,e/2),k.lineTo(-t/2,e/2),k.lineTo(-t/2,-e/2),k.holes.push(j(t,e,r)),k})(),l),u=[],i=Math.max(8,Math.round((t+e)*2/.22)),M=j(t+a,e+a,r+a*.4).getSpacedPoints(i);for(let k=0;k<i;k++)u.push([M[k].x,M[k].y]);return{frame:s,seal:d,cornerFill:b,bolts:u,depth:n,r}}function Ce(t,e,a=10){const n=new Ke(t,Math.max(.001,e-2*t),4,a);return n.index?n.toNonIndexed():n}const Y={plate:.006,bevel:.0026,minV:.2},Re=["vent","handle","label","screen"],Pa=8,Me=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return(e>>>0)/4294967296},Z={W:["x",1,"z","y"],E:["x",-1,"z","y"],S:["z",1,"x","y"],N:["z",-1,"x","y"],F:["y",1,"x","z"],C:["y",-1,"x","z"]};function J(t,e,a,n,l,m,r){const[o,c,s,f]=Z[t.side],h={x:t.x,y:t.y,z:t.z}[o],d={},b=h+c*m,u=h+c*r;return d[o+"0"]=Math.min(b,u),d[o+"1"]=Math.max(b,u),d[s+"0"]=e,d[s+"1"]=a,d[f+"0"]=n,d[f+"1"]=l,d}const oe=(t,e,a,n)=>t.slab(e,a.x0,a.y0,a.z0,a.x1,a.y1,a.z1,n);function Oa(t,e,a,n){const[l,m,r,o]=Z[t.side],c={x:t.x,y:t.y,z:t.z}[l],s={x:0,y:0,z:0};return s[r]=e,s[o]=a,s[l]=c+m*n,[s.x,s.y,s.z]}function Ea(t){const[e,a]=Z[t.side];return[e==="x"?a:0,e==="y"?a:0,e==="z"?a:0]}function re(t,e,a,n,l){const[m,r,o,c]=Z[e.side],s={x:e.x,y:e.y,z:e.z}[m],f={x:new G(1,0,0),y:new G(0,1,0),z:new G(0,0,1)},h=f[o].clone(),d=f[c].clone(),b=f[m].clone().multiplyScalar(r);b.clone().cross(h).dot(d)<0&&h.negate();const u={x:0,y:0,z:0};u[o]=a,u[c]=n,u[m]=s+r*l;const i=t.index?t.toNonIndexed():t.clone();return i.applyMatrix4(new be().makeBasis(h,d,b).setPosition(u.x,u.y,u.z)),i}const Ga=["wall","ceil","floor"];function Te(t){const e={};for(const a of Ga)t[a]&&(e["mk_plate_"+a]=["mk_plate_"+a,t[a][1]]);return e}function Ka(t,e){const[a,n,l,m]=Z[t.side],r=Y.plate,o=Y.bevel,c=n>0?e[a+"0"]:e[a+"1"],s=e[l+"0"],f=e[l+"1"],h=e[m+"0"],d=e[m+"1"],b=(A,g,p)=>{const v={x:0,y:0,z:0};return v[l]=A,v[m]=g,v[a]=c+n*p,[v.x,v.y,v.z]},u=[b(s,h,0),b(f,h,0),b(f,d,0),b(s,d,0)],i=[b(s+o,h+o,r),b(f-o,h+o,r),b(f-o,d-o,r),b(s+o,d-o,r)],M=[[i[0],i[1],i[2],i[3]],[u[0],u[1],i[1],i[0]],[u[1],u[2],i[2],i[1]],[u[2],u[3],i[3],i[2]],[u[3],u[0],i[0],i[3]]],k=[],x=[],_={x:0,y:0,z:0};_[a]=n;const w=(A,g)=>[A[0]-g[0],A[1]-g[1],A[2]-g[2]],y=(A,g)=>[A[1]*g[2]-A[2]*g[1],A[2]*g[0]-A[0]*g[2],A[0]*g[1]-A[1]*g[0]],R=[(i[0][0]+i[2][0])/2,(i[0][1]+i[2][1])/2,(i[0][2]+i[2][2])/2];for(const A of M){let g=y(w(A[1],A[0]),w(A[2],A[0]));const p=[(A[0][0]+A[2][0])/2,(A[0][1]+A[2][1])/2,(A[0][2]+A[2][2])/2],v=w(p,[R[0]-_.x*r,R[1]-_.y*r,R[2]-_.z*r]);let C=[0,1,2,0,2,3];g[0]*v[0]+g[1]*v[1]+g[2]*v[2]<0&&(C=[0,2,1,0,3,2],g=g.map(z=>-z));const T=Math.hypot(...g)||1;for(const z of C)k.push(...A[z]),x.push(g[0]/T,g[1]/T,g[2]/T)}const E=new De;return E.setAttribute("position",new se(k,3)),E.setAttribute("normal",new se(x,3)),E}function Ne(t,e,a,n,l,m){const r=Math.max(0,Math.min(l,(e-t)/2-1e-4,(n-a)/2-1e-4)),o=[],c=[[e-r,a+r,-Math.PI/2],[e-r,n-r,0],[t+r,n-r,Math.PI/2],[t+r,a+r,Math.PI]];for(const[s,f,h]of c)for(let d=0;d<=m;d++){const b=h+d/m*Math.PI/2;o.push([s+r*Math.cos(b),f+r*Math.sin(b)])}return o}function Fa(t,e,{r:a=He.plate,seg:n=2}={}){const[l,m,r,o]=Z[t.side],c=Y.plate,s=Y.bevel*1.6,f=m>0?e[l+"0"]:e[l+"1"],h=e[r+"0"],d=e[r+"1"],b=e[o+"0"],u=e[o+"1"],i=(N,S,O)=>{const P={x:0,y:0,z:0};return P[r]=N,P[o]=S,P[l]=f+m*O,new G(P.x,P.y,P.z)},M=Ne(h,d,b,u,a,n).map(([N,S])=>i(N,S,0)),k=Ne(h+s,d-s,b+s,u-s,Math.max(.005,a-s),n).map(([N,S])=>i(N,S,c)),x=(h+d)/2,_=(b+u)/2,w=i(x,_,c);i(x,_,c+1);const y=[],R=M.length;for(let N=0;N<R;N++){const S=(N+1)%R;y.push([w,k[N],k[S]],[M[N],M[S],k[S]],[M[N],k[S],k[N]])}const E=[],A=[],g=new G,p=new G,v=new G,C=new G,T=new G;for(let[N,S,O]of y){v.crossVectors(g.subVectors(S,N),p.subVectors(O,N)).normalize(),C.copy(N).add(S).add(O).divideScalar(3),T.subVectors(C,i(x,_,-1)),v.dot(T)<0&&([S,O]=[O,S],v.negate());for(const P of[N,S,O])E.push(P.x,P.y,P.z),A.push(v.x,v.y,v.z)}const z=new De;return z.setAttribute("position",new se(E,3)),z.setAttribute("normal",new se(A,3)),z}function Da(t,e,a,n,l){const m=a.x1-a.x0,r=a.y1-a.y0,o=a.z1-a.z0,c=(a.x0+a.x1)/2,s=(a.y0+a.y1)/2,f=(a.z0+a.z1)/2,h=l==="phone"?Ka(n,a):Fa(n,a),d=h.attributes.position.count,b=new Float32Array(d*3),u=new Float32Array(d*3);for(let i=0;i<d;i++)b.set([m/2,r/2,o/2],i*3),u.set([c,s,f],i*3);h.setAttribute("aMkHalf",new ye(b,3)),h.setAttribute("aMkMid",new ye(u,3)),t.add("mk_plate_"+e,h)}function La(t,e=0,a=.35){if(!"WESN".includes(t.side)||t.hull||Me(t.id+":"+e)>=a)return null;const l=Re[Math.floor(Me(t.id+"#"+e)*Re.length)];return l==="screen"&&t.v0<1.2?"label":l==="handle"&&t.v0>1.6?"vent":l}function Ba(t,{tiles:e=[],open:a=new Set,dado:n=.9,seed:l=0,density:m=.35,screens:r=null,keepOpen:o=!1,gap:c=.01,tier:s="desktop",keyOf:f=null}={}){const h=Y.plate,d=c,b={plates:0,vent:0,handle:0,label:0,screen:0,emit:[]};let u=0;for(const i of e){if(i.hull||a.has(i.id)&&!o)continue;const M="WESN".includes(i.side),k=M?Math.max(i.v0,n+.03):i.v0,x=i.v1;if(x-k<Y.minV)continue;const _=f?f(i):M?"wall":i.side==="C"?"ceil":"floor";Da(t,_,J(i,i.u0+d,i.u1-d,k+d,x-d,0,h),i,s),b.plates++;const w=M&&k===i.v0?La(i,l,m):null;if(!w)continue;const y=(i.u0+i.u1)/2,R=(k+x)/2,E=i.u1-i.u0-.16,A=x-k-.16;if(w==="vent"){oe(t,"steelDark",J(i,y-E/2+.03,y+E/2-.03,R-A*.3,R+A*.3,h-.004,h+.001),{bevel:0});for(let g=0;g<5;g++){const p=R-A*.3+(g+.5)*A*.6/5;oe(t,"steel",J(i,y-E/2+.04,y+E/2-.04,p-.009,p+.009,h,h+.012),{bevel:0})}for(const g of[-1,1])oe(t,"steel",J(i,y+g*(E/2-.015)-.015,y+g*(E/2-.015)+.015,R-A*.32,R+A*.32,h,h+.016),{bevel:0})}else if(w==="handle"){const g=y+E*.35,p=Ce(.012,.26,10),v=Ce(.009,.05,8).rotateX(Math.PI/2);t.add("steel",re(p,i,g,R,h+.042));for(const C of[-1,1])t.add("steelDark",re(v.clone().translate(0,C*.1,.02),i,g,R,h))}else if(w==="label"){const g=i.u0+.12+.11,p=x-.12-.05,v=Me(i.id+"c")<.5?"yellow":"white";oe(t,v,J(i,g-.11,g+.11,p-.045,p+.045,h,h+.003),{bevel:0});for(const C of[-1,1])oe(t,"steelDark",J(i,g+C*.09-.006,g+C*.09+.006,p-.006,p+.006,h+.003,h+.006),{bevel:0})}else if(w==="screen"&&r){const g=Math.min(.34,E),p=Math.min(.2,A),v=Sa(g,p,{band:.025,depth:.02,r:.02,seg:3});t.add("steelDark",re(v.frame,i,y,R,h)),t.add("steelDark",re(v.cornerFill,i,y,R,h+.008)),t.add("mk_screen",r.quad(i,y,R,g,p,h+.01,u++%Pa)),b.emit.push({kind:"screen",p:Oa(i,y,R,h+.012),n:Ea(i),w:g,h:p})}else continue;b[w]++}return b}const Wa=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function ie(t,e,a){let n=[[t,e]];for(const[l,m]of a)n=n.flatMap(([r,o])=>m<=r||l>=o?[[r,o]]:[[r,Math.min(o,l)],[Math.max(r,m),o]].filter(([c,s])=>s-c>1e-6));return n}function Va(t=ne,e,a=q){const n=e.width,l=e.sizes,m=e.minW,r=[],o=(c,s,f,h,d,b,u,i)=>{let M=b,k=0;for(;M<u-1e-6;){const x=k===0&&s%2?l[0]/2:l[Math.floor(Wa(`${c}:${s}:${f}:${k}`)*l.length)],_=u-(M+x)<m?u:Math.min(u,M+x);_-M>=m&&r.push({id:`${c}.${s}.${f}.${k}`,side:"F",x:0,y:i+(e.under||0),z:0,u0:h,u1:d,v0:M,v1:_}),k++,M=_}};for(const[c,s,f,h,d,b]of t){if(!(e.roofs||[]).includes(c))continue;let u=0;for(let i=s;i<f-1e-6;i+=n,u++){const M=f-(i+n)<m?f:Math.min(f,i+n);if(M-i<m)continue;if((a?ie(i,M,[[a.x0,a.x1]]):[[i,M]]).forEach(([x,_],w)=>{_-x>=m&&o(c,u,"o"+w,x,_,h,d,b)}),a&&i<a.x1&&M>a.x0){const x=Math.max(i,a.x0),_=Math.min(M,a.x1);_-x>=m&&ie(h,d,[[a.z0,a.z1]]).forEach(([w,y],R)=>o(c,u,"c"+R,x,_,w,y,b))}}}return r}function Ia(t,e,a){for(const[l,m,r,o,c,s]of ne){if(!(e.roofs||[]).includes(l)||!e.under)continue;const f=m+.01,h=r-.01,d=o+.01,b=c-.01,u=a?ie(f,h,[[a.x0,a.x1]]):[[f,h]];for(const[i,M]of u)t.slab(e.underKey,i,s,d,M,s+e.under,b,{bevel:0});if(a&&f<a.x1&&h>a.x0)for(const[i,M]of ie(d,b,[[a.z0,a.z1]]))t.slab(e.underKey,Math.max(f,a.x0),s,i,Math.min(h,a.x1),s+e.under,M,{bevel:0})}}function Ha(t,e,{tier:a="desktop"}={}){const n=Va(ne,e,q);return Ia(t,e,q),{...Ba(t,{tiles:n,density:0,gap:e.gap,tier:a,keyOf:()=>e.key}),tiles:n.length}}const H={r:.016,h:.075,post:.028},Se={h:.03},ue={s:.6,rim:.05,t:.02};function Pe(t,e,a,n,l,m,r,o){const c=Math.max(2,Math.round(r/.4)+1),s=m==="x"?[1,0]:[0,1],f=i=>[a+s[0]*(i-r/2),l+s[1]*(i-r/2)];for(let i=0;i<c;i++){const[M,k]=f(r*i/(c-1));t.box(e,M,n+H.h/2,k,H.post,H.h,H.post,{bevel:0})}const[h,d]=f(0),[b,u]=f(r);t.pipe(e,[h,n+H.h,d],[b,n+H.h,u],H.r,{seg:6}),o.push({kind:"handrail",at:[a,n+H.h,l]})}function qa(t,e,a,n,l,m,r){t.pipe(e.cable,a,n,l,{seg:6});const o=Math.hypot(n[0]-a[0],n[1]-a[1],n[2]-a[2]),c=Math.max(1,Math.floor(o/m));for(let s=0;s<=c;s++){const f=s/c,h=[a[0]+(n[0]-a[0])*f,a[1]+(n[1]-a[1])*f,a[2]+(n[2]-a[2])*f],d=Math.abs(n[0]-a[0])>Math.abs(n[2]-a[2]);t.box(e.clamp,h[0],h[1],h[2],d?Se.h:l*2+.02,l*2+.02,d?l*2+.02:Se.h,{bevel:0}),r.push({kind:"clamp",at:h})}}function Ua(t,e,a,n,l,m){const r=ue.s,o=ue.rim,c=ue.t;for(const[s,f,h,d]of[[a,l-r/2+o/2,r,o],[a,l+r/2-o/2,r,o],[a-r/2+o/2,l,o,r-2*o],[a+r/2-o/2,l,o,r-2*o]])t.box(e.frame,s,n+c/2,f,h,c,d,{bevel:0});t.box(e.lid,a,n+c*.35,l,r-2*o,c*.7,r-2*o,{bevel:0}),t.pipe(e.handle,[a-.1,n+c+.03,l],[a+.1,n+c+.03,l],.01,{seg:5});for(const s of[-1,1])t.box(e.handle,a+s*.1,n+c+.015,l,.015,.03,.015,{bevel:0});for(const[s,f]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(e.frame,a+s*(r/2-o/2),n+c+.004,l+f*(r/2-o/2),.02,.008,.02,{bevel:0});m.push({kind:"hatch",at:[a,n+c,l]})}function $a(t,e,a,n,l,m){t.add(e.body,new he(.055,.055,.14,10),t.mtx(a,n+.02,l)),t.pipe(e.body,[a,n+.09,l],[a,n+.17,l],.012,{seg:6}),t.add(e.wheel,new Le(.075,.011,5,14),t.mtx(a,n+.17,l,Math.PI/2,0,0)),m.push({kind:"valve",at:[a,n+.17,l]})}function ja(t,e,a){const n=[],l=Object.fromEntries(ne.map(o=>[o[0],o[5]+(a?(a.under||0)+.006:0)])),m=Object.fromEntries(ne.map(o=>[o[0],o]));for(const o of e.cables||[])qa(t,e.keys,o.from,o.to,o.r,o.step,n);for(const o of e.handrails||[])Pe(t,e.keys.rail,o.at[0],o.at[1],o.at[2],o.ax,o.len,n);const r=e.roofRails;if(r)for(const o of r.roofs){const[,c,s,f,h]=m[o],d=l[o],b=h-f>=s-c,[u,i,M,k]=b?[f,h,c,s]:[c,s,f,h];for(const x of[M+r.inset,k-r.inset])for(let _=u+r.step/2;_<i-r.len/2;_+=r.step){const[w,y]=b?[x,_]:[_,x];q&&w>q.x0-.5&&w<q.x1+.5&&y>q.z0-.5&&y<q.z1+.5||Pe(t,e.keys.rail,w,d,y,b?"z":"x",r.len,n)}}for(const o of e.hatches||[])Ua(t,e.keys,o.at[0],o.roof?l[o.roof]:o.at[1],o.at[2],n);for(const o of e.valves||[])$a(t,e.keys,o.at[0],o.at[1],o.at[2],n);return n}function Ja(t){return{cover(e,a,n,l,m,r,o,c){if(c){e.box(t.mli,a,n+r/2,l,m,r,o);for(const s of[-1,1])e.box(t.strap,a+s*m*.3,n+r/2,l,.05,r+.012,o+.012,{bevel:0})}else{e.box(t.block,a,n+r*.4,l,m,r*.8,o,{bevel:0});const s=Math.max(4,Math.round(m/.09));for(let f=0;f<s;f++)e.box(t.fin,a-m/2+(f+.5)*m/s,n+r*.8+.05,l,.012,.1,o-.04,{bevel:0})}},tank(e,a,n,l,m,r,o){const c=m*.72,s=m*1.3;e.add(r%2?t.tankAlt:t.tank,new Ke(c,s,6,16),e.mtx(a,n,l,Math.PI/2,0,0));for(const f of[-s/2,0,s/2])e.add(t.band,new Le(c+.015,.045,5,24),e.mtx(a,n,l+f));for(const f of[-s/2,s/2])e.box(t.band,(o+a-c)/2,n,l+f,a-c-o+.1,.2,.12,{bevel:0});e.pipe(t.pipe,[a-c*.5,n+c*.85,l],[o,n+c*.85,l],.05,{seg:6}),e.add(t.pipe,new he(.08,.08,.12,10),e.mtx(a-c*.5,n+c*.85,l,0,0,Math.PI/2))},radiator(e,a,n,l,m,r){const s=(n-a-.12)/3;for(let f=0;f<3;f++){const h=a+f*(s+.06);e.slab(t.radiator,h,l,r-.02,h+s,m,r+.02,{bevel:0})}for(const f of[l,m])e.slab(t.frame,a-.03,f-.03,r-.03,n+.03,f+.03,r+.03,{bevel:0});for(const f of[a,n])e.slab(t.frame,f-.03,l,r-.03,f+.03,m,r+.03,{bevel:0})},feed(e,a,n,l){const m=(o,c,s)=>new G(o,c,s).applyMatrix4(a).toArray(),r=m(0,l,0);for(let o=0;o<3;o++){const c=o*2.0944;e.pipe(t.strut,m(Math.cos(c)*n,n*n*.32,Math.sin(c)*n),r,.018,{seg:4})}e.add(t.feed,new he(.05,.12,.26,10).applyMatrix4(new be().makeRotationFromEuler(new aa().setFromRotationMatrix(a))),new be().makeTranslation(r[0],r[1],r[2]))}}}const Xa="drift.station/0",Qa={wall:"thermal_paint",ceil:"anodized_panel",white:"thermal_paint:sun",wallDark:"anodized_panel",steelDark:"anodized_panel",steel:"anodized_panel:light",floor:"steel_tread",orange:"paint_worn_ochre",clothWarm:"mli_silver",cloth:"mli_silver",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",rubber:"cable_braid",copper:"steel_bare:copper",bronze:"steel_bare:bronze",weld:"steel_bare:weld",pad:"rubber:pad",mliGold:"mli_gold",radiator:"radiator_panel"},Ya=[{id:"outer_hatch",at:[0,1.1,6.85],r:.6},{id:"rail_w",at:[-2.3,1.06,7.4],r:.5},{id:"rail_e",at:[2.3,1.06,7.4],r:.5}],Za={key:"wall",width:1.2,sizes:[2.4,1.2],gap:.03,minW:.3,roofs:["airlock","corridor","hab","comm","mind","big","gallery"],under:.025,underKey:"steelDark"},et={keys:{rail:"yellow",cable:"rubber",clamp:"steel",frame:"steelDark",lid:"wallDark",handle:"steel",body:"steelDark",wheel:"red"},cables:[{id:"hullE",from:[2.36,.97,7.4],to:[2.36,.97,22.9],r:.02,step:.5},{id:"hullW",from:[-2.36,.97,7.4],to:[-2.36,.97,22.9],r:.02,step:.5},{id:"evaE",from:[24.97,6.98,-31.2],to:[24.97,6.98,-16.8],r:.02,step:.5},{id:"evaS",from:[9.2,6.98,-31.37],to:[24.8,6.98,-31.37],r:.02,step:.5},{id:"hullEdrop",from:[2.36,.95,13],to:[2.36,.62,13],r:.016,step:.33}],handrails:[{id:"hatchA",at:[12.5,6,-28.75],ax:"x",len:.8},{id:"hatchB",at:[20.5,6,-28.75],ax:"x",len:.8},{id:"service",at:[10.7,6,-22.2],ax:"x",len:.8}],roofRails:{roofs:["airlock","corridor","hab","comm","gallery"],step:3,len:1,inset:.35},hatches:[{id:"corridorN",roof:"corridor",at:[1.3,0,-20]},{id:"corridorS",roof:"corridor",at:[1.3,0,-34]},{id:"hab",roof:"hab",at:[6,0,-11]},{id:"gallery",roof:"gallery",at:[32.4,0,-24]},{id:"airlock",roof:"airlock",at:[0,0,3.5]}],valves:[{id:"pipeA",at:[-1.2,3.75,-10]},{id:"pipeB",at:[-1.2,3.75,-30]},{id:"facade",at:[-1.4,3.1,7.02]}]},at={cams:{deck:3,slope:3,rig:12,spot:12},views:[{id:"roof",x:0,y:7,z:-2,yaw:0,pitch:-.5,min:12}]},tt={mli:"mliGold",strap:"steelDark",block:"steelDark",fin:"steel",tank:"white",tankAlt:"orange",band:"steelDark",pipe:"steel",radiator:"radiator",frame:"steelDark",strut:"steel",feed:"white"},B={schema:Xa,materials:Qa,touch:Ya,sheathing:Za,details:et,gate:at,units:tt};function rt({tier:t="desktop",base:e="",details:a=!0}={}){const{map:n,bad:l}=Ie(F,B);if(l.length)throw new Error("станция: "+l.join("; "));const m=t==="desktop"?"desktop":"phone",r=Ca({tier:m,base:e,touch:(B.touch||[]).map(b=>[b.at[0],b.at[1],b.at[2],b.r])}),o=[...new Set(Object.values(n).map(b=>b.name))],c=r.levelMats(o);for(const b of Object.values(c)){const u=b.userData.mk;u&&u.uRoomMin&&(u.uRoomMin.value.set(-1e4,-1e4,-1e4),u.uRoomMax.value.set(1e4,1e4,1e4))}const s={};for(const[b,u]of Object.entries(Ra(F,B)))s[b]=[u[0],new Q(u[1]).getHex()];Object.assign(s,Te(s));for(const b of Object.keys(Te(s)))c[b]=c[s[b.slice(9)][0]];const f=class extends ta{constructor(b={}){super({...b,tints:s})}};function h(){if(!B.sheathing)return null;const b=new f,u=Ha(b,B.sheathing,{tier:m}),i=B.details&&a?ja(b,B.details,B.sheathing):[],M=b.build(c,{shadows:!1});return M.userData.room="outside",M.name="hullSheets",{group:M,stat:u,details:i}}const d=B.units?Ja(B.units):null;return{mk:r,mats:c,tints:s,Builder:f,dress:h,units:d,names:()=>o.slice(),ready:()=>r.ready(),tier:m}}export{B as STATION,rt as makeHull};
