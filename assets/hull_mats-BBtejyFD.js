import{o as He,J as Re,t as Te,x as Ne,f as U,b as G,K as Fe,c as Be,u as Ie,O as Ve,C as Z,X as Le,Y as pe,V as re,T as Ue,w as qe,Z as je,_ as Me,$ as $e,a0 as Se,a1 as Je,q as ve,M as Xe,j as Pe,k as oe,a2 as Qe,a3 as Ye,a4 as Ze}from"./index-BQsVbWsu.js";import{aS as ee,aE as V}from"./operator-CDThnaq_.js";const ea="drift.matlib/0",aa="Библиотека материалов станции (ТЗ 29.11, docs/MATKIT.md, docs/MATERIALS.md). В файле комнаты - только имя или псевдоним. Поменял здесь - поменялось во всех комнатах.",ta={wall:"paint_worn_cream",wallDark:"paint_worn_cream:dark",ceil:"paint_worn_cream:ceil",orange:"paint_worn_ochre",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",O2:"paint_worn_teal:o2",N2:"paint_worn_teal:n2",H2:"paint_worn_teal:h2",white:"paint_worn_cream:white",paper:"plastic_panel:paper",floor:"steel_tread",steel:"steel_bare",steelDark:"steel_bare:dark",weld:"steel_bare:weld",bronze:"steel_bare:bronze",copper:"steel_bare:copper",niche:"steel_bare:niche",nicheFrame:"steel_bare",pad:"rubber:pad",cloth:"fabric_upholstery",clothBlue:"fabric_upholstery:blue",clothWarm:"fabric_upholstery:warm",wood:"composite_layered",lamp:"emissive_strip",lampWarm:"emissive_strip:warm",glowWarm:"emissive_strip:hot",emerg:"emissive_strip:red"},oa={thermal_paint:{class:"paint",set:"paint",tint:!0,color:"#8a877f",contrast:.24,ao:.3,rough:[.55,.75],metal:0,normal:.3,wear:{edge:.35,corner:.3,touch:.4,under:"aluminium"},core:"steel",variants:{sun:{color:"#959185"},shade:{color:"#838580"}}},mli_gold:{class:"metal",set:"mli_gold",tint:!0,color:"#c9a25a",rough:[.18,.4],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},mli_silver:{class:"metal",set:"mli_silver",tint:!0,color:"#c8ccd0",rough:[.15,.35],metal:1,normal:1.1,wear:{edge:.25},core:"wool"},anodized_panel:{class:"metal",set:"alu",tint:!0,color:"#3c434b",rough:[.35,.5],metal:.8,normal:.4,wear:{edge:.4,corner:.3},core:"steel",variants:{light:{color:"#a7aeb6"}}},radiator_panel:{class:"paint",set:"alu",tint:!0,color:"#e3e4e0",contrast:.06,ao:.1,rough:[.3,.45],metal:0,normal:.3,wear:{edge:.25,under:"aluminium"},core:"steel"},solar_cell:{class:"metal",set:"solar",color:"#2b3e66",rough:[.08,.2],metal:.6,normal:.5,core:"solid"},truss_tube:{class:"paint",set:"paint",tint:!0,color:"#c9cbc6",contrast:.1,ao:.2,rough:[.5,.65],metal:0,normal:.15,wear:{edge:.55,corner:.4,touch:.5,under:"steel_bare"},core:"steel"},cable_braid:{class:"plain",set:"fabric",tint:!0,color:"#3a3b3e",rough:[.7,.85],metal:0,normal:.8,wear:{floor:.2},core:"copper"},glass_port:{class:"glass",color:"#6f8aa0",rough:[.02,.06],metal:0,core:"solid"},paint_worn_cream:{class:"paint",set:"paint",tint:!0,color:"#c3c6bf",contrast:.12,ao:.2,rough:[.6,.66],metal:0,normal:.15,wear:{edge:.65,floor:.55,corner:.45,touch:.5,under:"primer"},core:"steel",variants:{dark:{color:"#5d646b"},ceil:{color:"#8e928d"},white:{color:"#d9d7cf"}}},paint_worn_teal:{class:"paint",set:"paint",tint:!0,color:"#579294",brand:"#84CBCD",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{o2:{color:"#2f6fb8"},n2:{color:"#3c3f44"},h2:{color:"#b8342a"}}},paint_worn_ochre:{class:"paint",set:"paint",tint:!0,color:"#c8641e",contrast:.12,ao:.2,rough:[.55,.62],metal:0,normal:.15,wear:{edge:.7,floor:.5,corner:.4,touch:.6,under:"primer"},core:"steel",variants:{yellow:{color:"#c9a227"},red:{color:"#8e2a22"}}},steel_bare:{class:"metal",set:"steel",tint:!0,color:"#b5bcc2",rough:[.28,.5],metal:1,normal:1,wear:{corner:.5,touch:.6,edge:.25},core:"steel",variants:{dark:{color:"#55595e"},weld:{color:"#e6ecf2"},bronze:{color:"#b8854a"},copper:{color:"#d0794a",core:"copper"},niche:{color:"#8a9096"}}},primer:{class:"metal",set:"steel",tint:!0,color:"#8b9095",contrast:.3,rough:[.55,.7],metal:.25,normal:.4,wear:{corner:.4},core:"steel"},steel_tread:{class:"metal",set:"tread",tint:!0,color:"#6f747a",contrast:.45,rough:[.24,.66],metal:1,normal:1,wear:{floor:.7,corner:.55},core:"steel"},aluminium:{class:"metal",set:"alu",tint:!0,color:"#cdd2d7",rough:[.32,.45],metal:1,normal:.6,wear:{edge:.3,corner:.3},core:"steel"},plastic_panel:{class:"plain",set:"plastic",tint:!0,color:"#d9d7cf",rough:[.42,.6],metal:0,normal:.6,wear:{floor:.45,corner:.45,edge:.25,touch:.4},core:"solid",variants:{paper:{color:"#5d5b55"}}},rubber:{class:"plain",set:"rubber",tint:!0,color:"#1b1c1f",rough:[.82,.95],metal:0,normal:.7,wear:{floor:.3,touch:.3},core:"solid",variants:{pad:{color:"#9a8f6a"}}},fabric_upholstery:{class:"plain",set:"fabric",tint:!0,color:"#6f7a63",rough:[.86,.96],metal:0,normal:1,wear:{touch:.55,floor:.3},core:"foam",variants:{blue:{color:"#3c4f6b"},warm:{color:"#9a7a55"}}},glass:{class:"glass",color:"#9fc4d8",rough:[.03,.08],metal:0,core:"solid"},wood_board:{class:"plain",set:"wood",tint:!1,color:"#d8c2a2",rough:[.72,.86],metal:0,normal:1,wear:{edge:.6,touch:.45,floor:.3},core:"wood"},composite_layered:{class:"plain",set:"plastic",tint:!0,color:"#7d817c",contrast:.35,rough:[.78,.9],metal:0,normal:.5,wear:{edge:.4,touch:.35},core:"fibre"},insulation:{class:"plain",set:"fabric",tint:!0,color:"#d8c48a",rough:[.95,1],metal:0,normal:1.4,wear:{floor:.3},core:"wool"},cable:{class:"plain",set:"rubber",tint:!0,color:"#262729",rough:[.55,.7],metal:0,normal:.5,wear:{floor:.3},core:"copper"},emissive_strip:{class:"glow",color:"#cfe2ff",power:3.2,variants:{warm:{color:"#ffd2a0",power:3},hot:{color:"#ffb060",power:4},red:{color:"#ff2a1a",power:2.6}}},screen:{class:"glow",color:"#9fe0ff",power:1.5}},na={warm_living:{tint:[1.05,1,.93],env:.6,emerg:.12,note:"жилой отсек: тёплый, аварийные огни тлеют"},cold_service:{tint:[.95,1,1.06],env:.55,emerg:.12,note:"служебный: холодный"},emergency_red:{tint:[1.18,.82,.78],env:.55,emerg:1,note:"авария: красный свет в полную силу"}},sa={hab_v1:"warm_living",hold_v1:"cold_service",shaft_v1:"cold_service"},ra={steel:{color:"#c4cbd1",rough:.3,metal:1,pattern:"scratch"},copper:{color:"#d07a4a",rough:.3,metal:1,pattern:"scratch"},wood:{color:"#b98d55",rough:.75,metal:0,pattern:"grain"},wool:{color:"#d9c27a",rough:1,metal:0,pattern:"fibre"},foam:{color:"#c9bf8e",rough:.95,metal:0,pattern:"pores"},fibre:{color:"#8e9187",rough:.9,metal:0,pattern:"grain"},solid:{color:"",rough:.6,metal:0,pattern:"none"}},W={schema:ea,note:aa,aliases:ta,materials:oa,moods:na,kitMood:sa,cores:ra},ia=JSON.parse('{"paint":{"source":"https://ambientcg.com/view?id=Paint004","license":"CC0-1.0","credit":"ambientCG (Paint004), CC0","from":"Paint004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.7216,"files":[{"path":"mat/paint_512_c.webp","size":512,"kind":"c","bytes":1954,"sha256":"cdad176c4e9217a53a3ff8c80ba5b6f7d847e3de70484d6ee80ee65f92dbd52e"},{"path":"mat/paint_512_n.webp","size":512,"kind":"n","bytes":51638,"sha256":"3a402c9f2fb599c874e8a620af035c07f99433a0bb303ba2af80ce279979b016"},{"path":"mat/paint_512_orm.webp","size":512,"kind":"orm","bytes":79328,"sha256":"f405680c8cd55ce515c1fc3f467fa459dc5bdf8b5b58ac47a0b63620adb5e290"},{"path":"mat/paint_1024_c.webp","size":1024,"kind":"c","bytes":6134,"sha256":"5ea301efea1b0efb7bd4f39944dc24d899ba080e3b2789a365a00d0e7b7b2857"},{"path":"mat/paint_1024_n.webp","size":1024,"kind":"n","bytes":244270,"sha256":"3512427a5448e49233865aa677acb80d341bb9b367e4dc879905fb220ad9e6fc"},{"path":"mat/paint_1024_orm.webp","size":1024,"kind":"orm","bytes":291056,"sha256":"c2036606e8eb80ac252718040b87a66db9149e541b5d28aa022ea133b2f8a297"}]},"steel":{"source":"https://ambientcg.com/view?id=Metal009","license":"CC0-1.0","credit":"ambientCG (Metal009), CC0","from":"Metal009 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2976,"files":[{"path":"mat/steel_512_c.webp","size":512,"kind":"c","bytes":15272,"sha256":"ed72bf7a3d856469a313139e92e1d23408c1097c43cd8dd8b8deac2172225c17"},{"path":"mat/steel_512_n.webp","size":512,"kind":"n","bytes":3058,"sha256":"d01669b53ab076d17862f07eecd9da4f8604650f8a1600d208ddd8e1dee6ad89"},{"path":"mat/steel_512_orm.webp","size":512,"kind":"orm","bytes":32378,"sha256":"eb1a5621a2ae1afdc2d9c5127de94b0feef21df464e3591d020c136fb62e5125"},{"path":"mat/steel_1024_c.webp","size":1024,"kind":"c","bytes":54110,"sha256":"a78bf727efc4916fcd502e2e6a98e84b759c789ab3bbafda215c9a19f71c5de9"},{"path":"mat/steel_1024_n.webp","size":1024,"kind":"n","bytes":52266,"sha256":"43a60dd03847a39f7be0c0651de5d4cbaec5afec401f88bee5b1c8cc737c7b34"},{"path":"mat/steel_1024_orm.webp","size":1024,"kind":"orm","bytes":116954,"sha256":"9c60007503cbb1a69b5aebeadac37768177dae552c12f4da122862bf3327851a"}]},"tread":{"source":"https://ambientcg.com/view?id=DiamondPlate001","license":"CC0-1.0","credit":"ambientCG (DiamondPlate001), CC0","from":"DiamondPlate001 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2064,"files":[{"path":"mat/tread_512_c.webp","size":512,"kind":"c","bytes":24566,"sha256":"7798a9c9c3f7e657c5f0c69ba86cf625b704c8c023691a426e956a0f61b7e6ca"},{"path":"mat/tread_512_n.webp","size":512,"kind":"n","bytes":60100,"sha256":"ff0f1ec8cebb74f4ac843fcd702b35a796c3b422308ac6ecbcd23bb2003071bc"},{"path":"mat/tread_512_orm.webp","size":512,"kind":"orm","bytes":104578,"sha256":"a2c6ae9dbdda329f47add601cafc6100d6e960a0e74506731f312a3c574ec0f1"},{"path":"mat/tread_1024_c.webp","size":1024,"kind":"c","bytes":72022,"sha256":"8a6f9da3dbaa5b5007e4dfb3c8d2ea13c2bd26de03dd8853bf47843db6b2233f"},{"path":"mat/tread_1024_n.webp","size":1024,"kind":"n","bytes":276818,"sha256":"62ed5230f3b9c5adea160cd22b336ff3d68903a736f34d39d023f5b1de33e2d3"},{"path":"mat/tread_1024_orm.webp","size":1024,"kind":"orm","bytes":316304,"sha256":"c8059918c8725736c19aaafd6b656d85226cd455bbeade0815afa5491518708e"}]},"alu":{"source":"https://ambientcg.com/view?id=Metal032","license":"CC0-1.0","credit":"ambientCG (Metal032), CC0","from":"Metal032 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.2424,"files":[{"path":"mat/alu_512_c.webp","size":512,"kind":"c","bytes":1754,"sha256":"0a2889539aafbbce94b9b9dd80ea008be63d9930e7ca6db4a207cf323622de70"},{"path":"mat/alu_512_n.webp","size":512,"kind":"n","bytes":548,"sha256":"9ec03e47e63acdb84856cf0b7d496d41b32a9854a421dd07271c73167f162d64"},{"path":"mat/alu_512_orm.webp","size":512,"kind":"orm","bytes":2542,"sha256":"2524f7c6cfbd30125f32ecf656928a3b079f1f94c1ff0619de6637abbe81c4f4"},{"path":"mat/alu_1024_c.webp","size":1024,"kind":"c","bytes":15470,"sha256":"b082a5ad93c9cacf9cbd449359ec6c29eec4e82b55f134e919987ffd5f2f5b8d"},{"path":"mat/alu_1024_n.webp","size":1024,"kind":"n","bytes":1948,"sha256":"ef1af1ca38990cdb87cf903847fe7056730f13f1f63d5d0e24d3961b93d4dfd5"},{"path":"mat/alu_1024_orm.webp","size":1024,"kind":"orm","bytes":11818,"sha256":"a95e756157714184113be50063f5b7266d14df75a6416ef75eb9af050f95833b"}]},"plastic":{"source":"https://ambientcg.com/view?id=Plastic010","license":"CC0-1.0","credit":"ambientCG (Plastic010), CC0","from":"Plastic010 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.3813,"files":[{"path":"mat/plastic_512_c.webp","size":512,"kind":"c","bytes":716,"sha256":"f723d3ebec4faeed238afd4a9f64f8703352d18334f2f77dfa58b014c7c4ca8d"},{"path":"mat/plastic_512_n.webp","size":512,"kind":"n","bytes":720,"sha256":"3873e72f4f614b9bc4be6722577ec982be84d19c42b76f0f355e2db342b4c699"},{"path":"mat/plastic_512_orm.webp","size":512,"kind":"orm","bytes":20420,"sha256":"8c80ee76f9230e2bc633e9df4faee97bace43b0908c2f1ea3968c9226c688268"},{"path":"mat/plastic_1024_c.webp","size":1024,"kind":"c","bytes":2572,"sha256":"7ecb814a9bebfef36e3f4f1f92298b350dd306a45b40b9cfda9e86d15643641e"},{"path":"mat/plastic_1024_n.webp","size":1024,"kind":"n","bytes":4656,"sha256":"1cb245f47001fb32e52d050364616094249ef70fee10ee2f7793ac2064b5e5a9"},{"path":"mat/plastic_1024_orm.webp","size":1024,"kind":"orm","bytes":88034,"sha256":"45a5fca248f9d4eed8c810ea01e552f48e3806d573b4c6f45d97bec6d2890ea0"}]},"fabric":{"source":"https://ambientcg.com/view?id=Fabric045","license":"CC0-1.0","credit":"ambientCG (Fabric045), CC0","from":"Fabric045 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.6,"mean":0.5477,"files":[{"path":"mat/fabric_512_c.webp","size":512,"kind":"c","bytes":77034,"sha256":"00afa8f6578e2d18891bd3b8a6937fbb8a004c2a6cec8aa5d78092b8a0f85c8e"},{"path":"mat/fabric_512_n.webp","size":512,"kind":"n","bytes":156840,"sha256":"a5cba522abdd0753dc626cb5288c6042083cb0be61e2a49e4fcb6c2f8a391e52"},{"path":"mat/fabric_512_orm.webp","size":512,"kind":"orm","bytes":51314,"sha256":"4c3a4e3b298de6b76b31561b2669084b0de3b3694b82d52eb33ac6aaee8f4286"},{"path":"mat/fabric_1024_c.webp","size":1024,"kind":"c","bytes":305958,"sha256":"4e7bed3d58ddeb7f2dac02f26cd30e2d6ab01f1573dc2f3ff0f0583518ba5dbf"},{"path":"mat/fabric_1024_n.webp","size":1024,"kind":"n","bytes":648394,"sha256":"f4a177ac043cf1a8ac03e2385b5669852654aa887a4cd8196b1a5f0539807b86"},{"path":"mat/fabric_1024_orm.webp","size":1024,"kind":"orm","bytes":186704,"sha256":"54345165a1414a751b83b40c13ed3faf205931b78b86434ca6d7e5f39a5b92ae"}]},"wood":{"source":"https://ambientcg.com/view?id=Wood049","license":"CC0-1.0","credit":"ambientCG (Wood049), CC0","from":"Wood049 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1.2,"mean":0.1375,"files":[{"path":"mat/wood_512_c.webp","size":512,"kind":"c","bytes":37248,"sha256":"3460638a1e10610ab823c289181305f20018b3372b3375c0c6a1fa3c4b2a3cba"},{"path":"mat/wood_512_n.webp","size":512,"kind":"n","bytes":52082,"sha256":"8c8ae90d3169dd9a98d3220c4a884e79e21f1d8678a37151d656d6171afa9be3"},{"path":"mat/wood_512_orm.webp","size":512,"kind":"orm","bytes":58066,"sha256":"17994991500f9ba23c3cbbd028916f6181264f38c8a0c4bb8f0c04e6e52901f5"},{"path":"mat/wood_1024_c.webp","size":1024,"kind":"c","bytes":128480,"sha256":"46ec69dc8118a6739fc9948abf91901e4099729faa05e621662a97d966d17bdb"},{"path":"mat/wood_1024_n.webp","size":1024,"kind":"n","bytes":245894,"sha256":"5ff4997aca0530e16f1d617b21f9b03bb5dfdeca25ab28e7a8275aab24ef2dab"},{"path":"mat/wood_1024_orm.webp","size":1024,"kind":"orm","bytes":315146,"sha256":"ddd6c9e508326bbe9e89cc533c33f783d8ebdf7974ab1922231ef78a02477802"}]},"rubber":{"source":"https://ambientcg.com/view?id=Rubber004","license":"CC0-1.0","credit":"ambientCG (Rubber004), CC0","from":"Rubber004 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.0248,"files":[{"path":"mat/rubber_512_c.webp","size":512,"kind":"c","bytes":51756,"sha256":"2daac0809c0d3580432fa93fde083f9dde083b736ae6188b5e5dd6d3df5886cb"},{"path":"mat/rubber_512_n.webp","size":512,"kind":"n","bytes":106114,"sha256":"7cafb7bd5f4b09e58d3cf9888da82fc508befc3e0d8064ea7992f66ba948b19b"},{"path":"mat/rubber_512_orm.webp","size":512,"kind":"orm","bytes":54540,"sha256":"ce59a78d15021ad18a0e1a69ff94a4fe81d073cf3f2ce728feb4d220ed3c7983"},{"path":"mat/rubber_1024_c.webp","size":1024,"kind":"c","bytes":217106,"sha256":"f26783eb7c9cbd3ce955af547bad07fec31b1a7f24376669e527a40ec438c2ad"},{"path":"mat/rubber_1024_n.webp","size":1024,"kind":"n","bytes":565042,"sha256":"43065ea3af520e756c24cb96c656b181c5128bfd371b10be498fab82f8005907"},{"path":"mat/rubber_1024_orm.webp","size":1024,"kind":"orm","bytes":366618,"sha256":"8b2c7257df5da49284d26ebe4bb79146e21bad8696f2dba44411fc3a3162255d"}]},"mli_gold":{"source":"https://ambientcg.com/view?id=Foil002","license":"CC0-1.0","credit":"ambientCG (Foil002), CC0","from":"Foil002 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.6955,"files":[{"path":"mat/mli_gold_512_c.webp","size":512,"kind":"c","bytes":718,"sha256":"9b87acb6a3d27693e69eb9b78fbfcc63beb2d94035f14b38abd4530d97cfc0a9"},{"path":"mat/mli_gold_512_n.webp","size":512,"kind":"n","bytes":126508,"sha256":"71c630e41c6881bf6591cb4e636f2c0a574e8ed71a58d4e701dbbb92db80201c"},{"path":"mat/mli_gold_512_orm.webp","size":512,"kind":"orm","bytes":13196,"sha256":"42a30d506a6f8886c1a44b479a0a45921971a686057b339db055346d72748dde"},{"path":"mat/mli_gold_1024_c.webp","size":1024,"kind":"c","bytes":3778,"sha256":"b750b8005934b65a4476cea8c1cd5bae54dcbb0bb38eef901bda9bae427ac11b"},{"path":"mat/mli_gold_1024_n.webp","size":1024,"kind":"n","bytes":442852,"sha256":"2f7aab47dbdde2f933bb8f7f215fe6285677dbfb5377376be38a9e615bacbdd6"},{"path":"mat/mli_gold_1024_orm.webp","size":1024,"kind":"orm","bytes":52352,"sha256":"6b4a54b89f15bdc2b2f116e3b59c6284c420aa3076ad99df58a20931ab5b05aa"}]},"mli_silver":{"source":"https://ambientcg.com/view?id=Foil003","license":"CC0-1.0","credit":"ambientCG (Foil003), CC0","from":"Foil003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":0.8,"mean":0.2141,"files":[{"path":"mat/mli_silver_512_c.webp","size":512,"kind":"c","bytes":1682,"sha256":"a5ce04515eb5dcc822f97ed4498c3f4653b4187415266f25b6f0c56e5f479cf6"},{"path":"mat/mli_silver_512_n.webp","size":512,"kind":"n","bytes":73934,"sha256":"0500578168f69e562cf769eb187267defdf2f6408e5c7a0456c3c617a5e29f14"},{"path":"mat/mli_silver_512_orm.webp","size":512,"kind":"orm","bytes":4550,"sha256":"7479769b782f269e4e1b77d64697d9a7a272631b9b18b4adf196d6ac4c82b22a"},{"path":"mat/mli_silver_1024_c.webp","size":1024,"kind":"c","bytes":12828,"sha256":"d341ee0ddd022a871845638b1316d149c1363a0c2709746252467407b7c7aeb6"},{"path":"mat/mli_silver_1024_n.webp","size":1024,"kind":"n","bytes":260462,"sha256":"021c4f389644a1b55d704016ffb4f2148608d11da2ab5e0cbd2cfd342e1f55cc"},{"path":"mat/mli_silver_1024_orm.webp","size":1024,"kind":"orm","bytes":23644,"sha256":"0334810717f52d823370067ff5e4d5c2f2799173117f0a10f886a847c951c8ca"}]},"solar":{"source":"https://ambientcg.com/view?id=SolarPanel003","license":"CC0-1.0","credit":"ambientCG (SolarPanel003), CC0","from":"SolarPanel003 2K-JPG: Color, NormalGL, Roughness, Metalness, AmbientOcclusion","tile":1,"mean":0.0544,"files":[{"path":"mat/solar_512_c.webp","size":512,"kind":"c","bytes":56536,"sha256":"29f4685afb087cbf000ff7c8e43b5d2fca7539ab33ca2eb92963f3a891300394"},{"path":"mat/solar_512_n.webp","size":512,"kind":"n","bytes":5368,"sha256":"84dcf2ffa7e0f15ed0dae7d49686518c7078c28e77ac6c9ffbe8cdcf244aad88"},{"path":"mat/solar_512_orm.webp","size":512,"kind":"orm","bytes":32668,"sha256":"35f28b66901718fc0c44b0d23a4f7a331ee6ec3a3aa805c8c41906107d3febc2"},{"path":"mat/solar_1024_c.webp","size":1024,"kind":"c","bytes":170740,"sha256":"e7679c651ec8e4db48c091f50421f61da123cd766d2e530e95087019267b1de0"},{"path":"mat/solar_1024_n.webp","size":1024,"kind":"n","bytes":22136,"sha256":"f4a8147add53a04a886f7bee812acb1dc3766d50a09c26bd3d02b7a9c8119417"},{"path":"mat/solar_1024_orm.webp","size":1024,"kind":"orm","bytes":92570,"sha256":"325fedc06a6f42eca5506fa091ff8c0ebebf4652eca47ccef461461d52d4053c"}]}}'),Oe={sets:ia},ie=(t,e)=>!!t&&Object.prototype.hasOwnProperty.call(t,e);function $(t,e){if(!e||typeof e!="string")return null;let a=e,r=0;for(;ie(t.aliases,a)&&r++<4;)a=t.aliases[a];const[l,k="",i]=a.split(":");if(i!==void 0||!ie(t.materials,l))return null;const o=t.materials[l];if(k&&!ie(o.variants,k))return null;const n=k?{...o,...o.variants[k]}:{...o};return delete n.variants,{key:e,name:l,variant:k,def:n}}const L=16,Ke=["scorch","weld_seam","drag_marks","dust_settled","plain_frost","frost_lattice","walk_path","condensate_streak","breach_sweep"],ca=["factory","watch","after"],be=8,la={none:0,scratch:1,grain:2,fibre:3,pores:4},ma=`
attribute vec3 aMkHalf; attribute vec3 aMkMid;
#ifdef MK_FLAT
attribute vec3 aFlat; attribute vec3 aFlatN;
#endif
#ifdef MK_CUT
attribute float aCut;
#endif
varying vec3 vMkP; varying vec3 vMkN; varying vec3 vMkR; varying vec3 vMkH; varying vec3 vMkM; varying vec3 vMkO; varying float vMkCut;
`,fa=`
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
`,da=`
uniform sampler2D uMkC; uniform sampler2D uMkN; uniform sampler2D uMkORM;
uniform float uMkTile; uniform vec3 uMkColor; uniform vec2 uMkRough; uniform float uMkMetal; uniform float uMkNormal;
uniform float uMkTint; uniform float uMkMean; uniform float uMkContrast; uniform float uMkAOk; uniform vec4 uMkWear;
uniform vec3 uMkUnder; uniform vec2 uMkUnderRM;
uniform vec3 uMkCore; uniform vec2 uMkCoreRM; uniform float uMkCorePat;
uniform vec3 uRoomMin; uniform vec3 uRoomMax;
uniform vec4 uMkTouch[${be}];
uniform vec4 uMkTr[${L}]; uniform vec4 uMkTrB[${L}]; uniform vec4 uMkTrC[${L}]; uniform float uMkDust;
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
`,ka=`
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
  for (int i = 0; i < ${be}; i++) { vec4 t = uMkTouch[i]; if (t.w > 0.0) mkTouch = max(mkTouch, 1.0 - smoothstep(t.w * 0.3, t.w, distance(vMkR, t.xyz))); }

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
`;function ua(t,e){Object.assign(t.uniforms,e.userData.mk),t.vertexShader=ma+t.vertexShader.replace("#include <worldpos_vertex>",fa),t.fragmentShader=da+t.fragmentShader.replace("#include <map_fragment>",ka).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor = mkRough;").replace("#include <metalnessmap_fragment>","float metalnessFactor = mkMetal;").replace("#include <normal_fragment_maps>","normal = mkPerturb(normal, mkQ0, mkQ1, mkS0, mkS1, normalize(mkTN));").replace("#include <aomap_fragment>",`#include <aomap_fragment>
  reflectedLight.indirectDiffuse *= mkAO; reflectedLight.indirectSpecular *= mkAO;`)}function ba(t){return"mk1:"+Object.keys(t).sort().map(e=>t[e]===""?e:e+"="+t[e]).join(",")}const ha={c:()=>ce([204,204,204,255],!0),n:()=>ce([128,128,255,255],!1),orm:()=>ce([255,140,0,255],!1)};function ce(t,e){const a=new He(new Uint8Array(t),1,1,Re);return a.colorSpace=e?Te:Ne,a.needsUpdate=!0,a}function pa(t,e){const a=t&&t.moods||{},r=t&&t.kitMood&&t.kitMood[e]||"warm_living";return{name:r,...a[r]||{tint:[1.05,1,.93],env:1,emerg:.12}}}const Ma="watch";function Ee(t,e){const a=e.on||{},r=Object.keys(a);if(r.length!==1)return"on: нужна ровно одна цель (деталь, проём, пол, потолок или стена)";const l=t.G||.5,[k,i,o]=t.size,n=e.span||[1,1],[m]=r,u=a[m],b=(s,h,d)=>Number.isInteger(s)&&s>=0&&s+h<=d+1e-6;if(m==="prefab"){const s=[1/0,1/0,1/0,-1/0,-1/0,-1/0],h=(f,x)=>{for(let _=0;_<3;_++)s[_]=Math.min(s[_],f[_]),s[_+3]=Math.max(s[_+3],x[_])};let d=null,c=0,M=!1;for(const f of t.statics)f.prefab===u&&f.kind!=="glass"&&h([f.x0,f.y0,f.z0],[f.x1,f.y1,f.z1]);for(const f of t.hatches||[])f.id===u&&(h([f.x0,-.02,f.z0],[f.x1,.02,f.z1]),M=!0);for(const f of t.parts)if(f.prefab===u){const x=Math.hypot(f.h[0],f.h[2]),_=f.yaw||0,w=_?x:f.h[0],z=_?x:f.h[2];h([f.p[0]-w,f.p[1]-f.h[1],f.p[2]-z],[f.p[0]+w,f.p[1]+f.h[1],f.p[2]+z]),d=f.id,c++}return s[3]>s[0]?{box:s,part:c===1?d:null,parts:c,hatch:M}:`prefab ${u}: в комнате нет`}if(m==="portal"){const s=t.portals.find(M=>M.id===u);if(!s)return`portal ${u}: в комнате нет`;const h=s.y0||0,d=.06;return{box:{W:[0,h,s.a0,d,s.y1,s.a1],E:[k-d,h,s.a0,k,s.y1,s.a1],S:[s.a0,h,0,s.a1,s.y1,d],N:[s.a0,h,o-d,s.a1,s.y1,o]}[s.side],wall:s.side}}if(m==="floor"||m==="ceiling"){if(!Array.isArray(u)||u.length!==2)return`${m}: [i, k]`;let[s,h]=u,[d,c]=n;if(e.to){const[f,x]=e.to;d=Math.abs(f-s)+1,c=Math.abs(x-h)+1,s=Math.min(s,f),h=Math.min(h,x)}if(!b(s,d,k/l)||!b(h,c,o/l))return`${m} ${JSON.stringify(u)}: вне комнаты`;const M=m==="floor"?0:i;return{box:[s*l,M-.06,h*l,(s+d)*l,M+.12,(h+c)*l],floor:m==="floor"}}if(m==="wall"){if(!u||!"WESN".includes(u.side)||!Array.isArray(u.at))return"цель на стене: сторона и клетка [по длине, по высоте]";const s="WE".includes(u.side)?o:k,[h,d]=u.at,[c,M]=n;if(!b(h,c,s/l)||!b(d,M,i/l))return`стена ${JSON.stringify(u)}: клетка за пределами`;const f=h*l,x=(h+c)*l,_=d*l,w=(d+M)*l,z=.08;return{box:{W:[0,_,f,z,w,x],E:[k-z,_,f,k,w,x],S:[f,_,0,x,w,z],N:[f,_,o-z,x,w,o]}[u.side],wall:u.side}}return`on: непонятная цель ${m}`}const De=["dust_settled","plain_frost","condensate_streak","walk_path","breach_sweep"];function va(t={},e=null,{areaInLoop:a=!1}={}){const r=Array.from({length:L},()=>new U(0,-100,0,0)),l=Array.from({length:L},()=>new U(-1,1,0,0)),k=Array.from({length:L},()=>new U(0,0,0,0));let i=0;const o=new Set;for(const n of t.traces||[]){const m=Ke.indexOf(n.kind);if(m<0||i>=L||!e||!a&&De.includes(n.kind))continue;const u=Ee(e,n);if(typeof u=="string")continue;const[b,s,h,d,c,M]=u.box,f=n.dir||[1,0],x=Math.hypot(f[0],f[1]),_=(d-b)/2,w=(c-s)/2,z=(M-h)/2;r[i].set((b+d)/2,(s+c)/2,(h+M)/2,Math.max(_,w,z)),l[i].set(m,x?f[0]/x:0,x?f[1]/x:0,n.strength),k[i].set(_,w,z,ca.indexOf(n.age||Ma)),i++,o.add(n.kind)}return{uMkTr:{value:r},uMkTrB:{value:l},uMkTrC:{value:k},uMkDust:{value:t.dust??0},count:i,kinds:[...o]}}function _a(t={},e=null,{step:a=.125}={}){const r=(t.traces||[]).filter(d=>De.includes(d.kind));if(!r.length||!e)return null;const[l,k,i]=e.size,o=Math.ceil(l/a)+1,n=Math.ceil(k/a)+1,m=Math.ceil(i/a)+1,u=new Uint8Array(o*n*m*4);let b=0,s=[0,1];const h=(d,c)=>Math.max(0,Math.min(1,d/c));for(const d of r){const c=Ee(e,d);if(typeof c=="string")continue;const[M,f,x,_,w,z]=c.box,T=(M+_)/2,N=(f+w)/2,v=(x+z)/2,p=[(_-M)/2,(w-f)/2,(z-x)/2];if(d.kind==="condensate_streak"&&(b=Math.max(b,d.strength)),d.kind==="breach_sweep"&&d.dir){const A=Math.hypot(d.dir[0],d.dir[1])||1;s=[d.dir[0]/A,d.dir[1]/A]}const C=Math.max(0,Math.floor((M-.02)/a)),y=Math.min(o-1,Math.ceil((_+.02)/a)),g=Math.max(0,Math.floor((f-.02)/a)),K=Math.min(n-1,Math.ceil((w+.02)/a)),O=Math.max(0,Math.floor((x-.02)/a)),R=Math.min(m-1,Math.ceil((z+.02)/a));for(let A=O;A<=R;A++)for(let S=g;S<=K;S++)for(let P=C;P<=y;P++){const D=[P*a,S*a,A*a],F=[D[0]-T,D[1]-N,D[2]-v];let E=1e9;for(let H=0;H<3;H++)Math.abs(F[H])>p[H]+a?E=-1:p[H]>.15&&(E=Math.min(E,p[H]-Math.abs(F[H])));if(E<0)continue;const ae=E>1e8?1:h(E+a*.5,.12),he=((A*n+S)*o+P)*4,X=(H,Q)=>{u[he+H]=Math.max(u[he+H],Math.round(255*Math.max(0,Math.min(1,Q))))};if(d.kind==="plain_frost")X(0,d.strength*ae);else if(d.kind==="dust_settled")p[1]>.3&&F[1]<p[1]*.4||X(1,d.strength*ae);else if(d.kind==="condensate_streak")X(2,p[1]-F[1]<=2*p[1]?1-(p[1]-F[1])/(2*p[1]):0);else if(d.kind==="walk_path")X(3,.5*d.strength*ae);else if(d.kind==="breach_sweep"){const H=(F[0]*s[0]+F[2]*s[1])/Math.max(Math.abs(s[0])*p[0]+Math.abs(s[1])*p[2],.01),Q=Math.min(1,Math.max(0,(H+1)/2));X(3,.5+.5*d.strength*ae*Q*Q*(3-2*Q))}}}return{data:u,nx:o,ny:n,nz:m,step:a,wetK:b,bdir:s,kinds:[...new Set(r.map(d=>d.kind))]}}const _e={phone:{size:512,tri:!1,aniso:2,bolt:"quad"},desktop:{size:1024,tri:!0,aniso:8,bolt:"quad"},high:{size:1024,tri:!0,aniso:16,bolt:"quad"},cine:{size:1024,tri:!0,aniso:16,bolt:"solid"}},le=t=>new Z(t),me=new Map,ke=new Set;function fe(t,e,a,r,l){const k=`${e}:${a}:${r}`;if(me.has(k))return me.get(k);const i=Oe.sets[e],o=i&&i.files.find(m=>m.size===a&&m.kind===r),n={value:ha[r]()};if(o&&typeof Image<"u"){const m=new Promise(u=>{const b=new Image;b.decoding="async",b.onload=()=>{const s=new Ue(b);s.colorSpace=r==="c"?Te:Ne,s.wrapS=s.wrapT=qe,s.anisotropy=l,s.needsUpdate=!0;const h=n.value;n.value=s,h.dispose(),u(!0)},b.onerror=()=>u(!1),b.src=t+o.path});ke.add(m),m.then(()=>ke.delete(m))}return me.set(k,n),n}function xa({tier:t="desktop",size:e=null,touch:a=[],base:r="",kit:l="",state:k=null,room:i=null,heavy:o=!1}={}){const n=_e[t]||_e.desktop,m={uRoomMin:{value:new G(0,0,0)},uRoomMax:{value:e?new G(...e):new G(1e3,1e3,1e3)}},u={value:Array.from({length:be},(v,p)=>a[p]?new U(a[p][0],a[p][1],a[p][2],a[p][3]||.35):new U(0,-100,0,0))},b={value:0},{count:s,kinds:h,...d}=va(k||{},i,{areaInLoop:o}),c=o?Object.fromEntries([["MK_TRACES",String(L)],...Ke.map(v=>["MK_K_"+v.toUpperCase(),""])]):s?Object.fromEntries([["MK_TRACES",String(s)],...h.map(v=>["MK_K_"+v.toUpperCase(),""])]):{},M=o?null:_a(k||{},i,{step:t==="phone"?.25:.125});let f=null;if(M){f=new Fe(M.data,M.nx,M.ny,M.nz),f.format=Re,f.type=Be,f.minFilter=f.magFilter=Ie,f.wrapS=f.wrapT=f.wrapR=Ve,f.unpackAlignment=1,f.needsUpdate=!0,c.MK_VOL="";for(const v of M.kinds)c["MK_V_"+v.toUpperCase()]="";d.uMkVol={value:f},d.uMkVolS={value:new G((M.nx-1)*M.step,(M.ny-1)*M.step,(M.nz-1)*M.step)},d.uMkVolK={value:new U(M.wetK,M.bdir[0],M.bdir[1],0)}}const x=new Map,_=[];function w(v,{flat:p=!1,cut:C=!1,vertex:y=!1}={}){const g=v.def;if(g.class==="glow"){const E=Le(g.color,g.power);return E.userData.mkName=v.name,E}if(g.class==="glass"){const E=new pe({color:g.color,roughness:g.rough[0],metalness:0,transparent:!0,opacity:.35,depthWrite:!1});return E.userData.mkName=v.name,E}const K=Oe.sets[g.set],O=W.cores[g.core],R=g.wear&&g.wear.under?$(W,g.wear.under).def:null,A={};g.class==="paint"&&(A.MK_PAINT=""),p&&(A.MK_FLAT=""),C&&(A.MK_CUT=""),n.tri&&(A.MK_TRI=""),Object.assign(A,c);const S=g.wear||{},P={uMkC:fe(r,g.set,n.size,"c",n.aniso),uMkN:fe(r,g.set,n.size,"n",n.aniso),uMkORM:fe(r,g.set,n.size,"orm",n.aniso),uMkTile:{value:K.tile},uMkColor:{value:le(g.color)},uMkRough:{value:new re(g.rough[0],g.rough[1])},uMkMetal:{value:g.metal},uMkNormal:{value:g.normal??1},uMkTint:{value:g.tint?1:0},uMkMean:{value:K.mean||.6},uMkContrast:{value:g.contrast??.6},uMkAOk:{value:g.ao??1},uMkWear:{value:new U(S.edge||0,S.floor||0,S.corner||0,S.touch||0)},uMkUnder:{value:le(R?R.color:"#000000")},uMkUnderRM:{value:new re(R?R.rough[0]:.5,R?R.metal:0)},uMkCore:{value:O.color?le(O.color):new Z(0,0,0)},uMkCoreRM:{value:new re(O.rough,O.metal)},uMkCorePat:{value:la[O.pattern]||0},uRoomMin:m.uRoomMin,uRoomMax:m.uRoomMax,uMkTouch:u,uMkOff:b,...d},D=new pe({color:16777215,roughness:1,metalness:1,vertexColors:y});D.defines=A,D.userData.mk=P,D.userData.mkName=v.name,D.userData.mkKey=v.key,D.onBeforeCompile=E=>ua(E,D);const F=ba(A);return D.customProgramCacheKey=()=>F,_.push(D),D}function z(v,{cut:p=!1,vertex:C=!1}={}){const y=(p?"cut|":"body|")+(C?"v|":"")+v;if(x.has(y))return x.get(y);const g=$(W,v);if(!g)throw new Error("matkit: нет материала "+v);const K=w(g,{cut:p&&g.def.class!=="glow"&&g.def.class!=="glass",vertex:C&&g.def.class!=="glow"&&g.def.class!=="glass"});return x.set(y,K),K}const T={};for(const v of[...Object.keys(W.aliases),...Object.keys(W.materials)]){const p=$(W,v);p&&p.def.class!=="glow"&&(T[v]=["mk_"+p.name,new Z(p.def.color).getHex()])}for(const[v,p]of Object.entries(W.materials))for(const C of Object.keys(p.variants||{})){const y=$(W,v+":"+C);y.def.class!=="glow"&&(T[v+":"+C]=["mk_"+v,new Z(y.def.color).getHex()])}function N(v=null){const p={};for(const C of v||Object.keys(W.materials)){const y=$(W,C);y.def.class!=="glow"&&(p["mk_"+C]=w(y,{flat:!0,vertex:y.def.class!=="glass"}))}return p}return{tier:t,cfg:n,material:z,tints:T,levelMats:N,mood:pa(W,l),state:k||{},traceN:s,ready:()=>Promise.all([...ke]),setOff(v){b.value=v?1:0},names:()=>[...x.keys()],dispose(){for(const v of _)v.dispose();f&&f.dispose()}}}const xe="drift.station/0";function We(t,e){const a={},r=[];(!e||e.schema!==xe)&&r.push(`схема: ждём ${xe}`);for(const[n,m]of Object.entries(e&&e.materials||{})){const u=$(t,m);u?u.def.class==="glow"?r.push(`${n}: ${m} светится - огни корпуса не здесь (этап 3)`):a[n]=u:r.push(`${n}: нет в библиотеке ${m}`)}const l=e&&e.sheathing;l&&((!["wall","ceil","floor"].includes(l.key)||!(e.materials||{})[l.key])&&r.push("обшивка: ключ листа - стена, потолок или пол, и он есть в таблице материалов"),l.width>=.3&&l.width<=3||r.push("обшивка: ширина ряда 0,3..3 м"),(!Array.isArray(l.sizes)||!l.sizes.length||!l.sizes.every(n=>n>=.3&&n<=4))&&r.push("обшивка: длины листов 0,3..4 м"),l.gap>0&&l.gap<=.05||r.push("обшивка: шов 0..0,05 м"),l.minW>0&&l.minW<=l.width||r.push("обшивка: наименьший лист от 0 до ширины ряда"),(!Array.isArray(l.roofs)||!l.roofs.length)&&r.push("обшивка: список крыш кольца пуст"),l.under&&!(l.under<=.05&&(e.materials||{})[l.underKey])&&r.push("обшивка: подложка до 0,05 м, её ключ - из таблицы материалов"));const k=e&&e.details,i=n=>Array.isArray(n)&&n.length===3&&n.every(Number.isFinite);if(k){for(const n of["rail","cable","clamp","frame","lid","handle","body","wheel"])k.keys&&(e.materials||{})[k.keys[n]]||r.push(`детали: ключ детали ${n} не из таблицы материалов`);for(const n of k.cables||[])(!i(n.from)||!i(n.to)||!(n.r>0&&n.r<=.1)||!(n.step>=.2))&&r.push(`детали: трасса ${n.id} - концы, радиус до 0,1 м, шаг хомутов от 0,2 м`);for(const n of[...k.handrails||[],...k.hatches||[],...k.valves||[]])i(n.at)||r.push(`детали: ${n.id} - место из трёх чисел`)}const o=e&&e.gate;if(o)for(const[n,m]of Object.entries(o.cams||{}))Number.isInteger(m)&&m>=1||r.push(`ворота: порог вида ${n} - целое от 1`);for(const[n,m]of(e&&e.touch||[]).entries())(!Array.isArray(m.at)||m.at.length!==3||!m.at.every(Number.isFinite))&&r.push(`touch[${n}].at: [x, y, z]`),m.r>0&&m.r<=2||r.push(`touch[${n}].r: 0..2 м`);return{map:a,bad:r}}function ga(t,e){const{map:a}=We(t,e),r={};for(const[l,k]of Object.entries(a))r[l]=["mk_"+k.name,k.def.color];return r}const Ge={plate:.04,windowK:.25};function q(t,e,a,r=0,l=0){const k=new Se,i=Math.max(0,Math.min(a,t/2-1e-4,e/2-1e-4)),o=r-t/2,n=l-e/2;return k.moveTo(o+i,n),k.lineTo(o+t-i,n),k.quadraticCurveTo(o+t,n,o+t,n+i),k.lineTo(o+t,n+e-i),k.quadraticCurveTo(o+t,n+e,o+t-i,n+e),k.lineTo(o+i,n+e),k.quadraticCurveTo(o,n+e,o,n+e-i),k.lineTo(o,n+i),k.quadraticCurveTo(o,n,o+i,n),k.userData={r:i},k}const ya=Math.PI/5,wa=(t,e)=>e>1?Je(t,ya):t;function za(t,e,{band:a=.09,depth:r=.07,seg:l=6,r:k=null}={}){const i=k===null?Math.max(Ge.windowK*e,.08):k,o=q(t+2*a,e+2*a,i+a*.8),n=q(t,e,i);o.holes.push(n);const m=wa(new Me(o,{depth:r,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:l>3?3:1,curveSegments:l}),l),u=q(t+.02,e+.02,i+.01),b=q(t-.02,e-.02,Math.max(.01,i-.01));u.holes.push(b);const s=new Me(u,{depth:r+.012,bevelEnabled:!1,curveSegments:l}),h=new $e((()=>{const f=new Se;return f.moveTo(-t/2,-e/2),f.lineTo(t/2,-e/2),f.lineTo(t/2,e/2),f.lineTo(-t/2,e/2),f.lineTo(-t/2,-e/2),f.holes.push(q(t,e,i)),f})(),l),d=[],c=Math.max(8,Math.round((t+e)*2/.22)),M=q(t+a,e+a,i+a*.4).getSpacedPoints(c);for(let f=0;f<c;f++)d.push([M[f].x,M[f].y]);return{frame:m,seal:s,cornerFill:h,bolts:d,depth:r,r:i}}function ge(t,e,a=10){const r=new je(t,Math.max(.001,e-2*t),4,a);return r.index?r.toNonIndexed():r}const J={plate:.006,bevel:.0026,minV:.2},ye=["vent","handle","label","screen"],Aa=8,ue=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return(e>>>0)/4294967296},se={W:["x",1,"z","y"],E:["x",-1,"z","y"],S:["z",1,"x","y"],N:["z",-1,"x","y"],F:["y",1,"x","z"],C:["y",-1,"x","z"]};function j(t,e,a,r,l,k,i){const[o,n,m,u]=se[t.side],b={x:t.x,y:t.y,z:t.z}[o],s={},h=b+n*k,d=b+n*i;return s[o+"0"]=Math.min(h,d),s[o+"1"]=Math.max(h,d),s[m+"0"]=e,s[m+"1"]=a,s[u+"0"]=r,s[u+"1"]=l,s}const Y=(t,e,a,r)=>t.slab(e,a.x0,a.y0,a.z0,a.x1,a.y1,a.z1,r);function te(t,e,a,r,l){const[k,i,o,n]=se[e.side],m={x:e.x,y:e.y,z:e.z}[k],u={x:new G(1,0,0),y:new G(0,1,0),z:new G(0,0,1)},b=u[o].clone(),s=u[n].clone(),h=u[k].clone().multiplyScalar(i);h.clone().cross(b).dot(s)<0&&b.negate();const d={x:0,y:0,z:0};d[o]=a,d[n]=r,d[k]=m+i*l;const c=t.index?t.toNonIndexed():t.clone();return c.applyMatrix4(new Xe().makeBasis(b,s,h).setPosition(d.x,d.y,d.z)),c}const Ca=["wall","ceil","floor"];function we(t){const e={};for(const a of Ca)t[a]&&(e["mk_plate_"+a]=["mk_plate_"+a,t[a][1]]);return e}function Ra(t,e){const[a,r,l,k]=se[t.side],i=J.plate,o=J.bevel,n=r>0?e[a+"0"]:e[a+"1"],m=e[l+"0"],u=e[l+"1"],b=e[k+"0"],s=e[k+"1"],h=(v,p,C)=>{const y={x:0,y:0,z:0};return y[l]=v,y[k]=p,y[a]=n+r*C,[y.x,y.y,y.z]},d=[h(m,b,0),h(u,b,0),h(u,s,0),h(m,s,0)],c=[h(m+o,b+o,i),h(u-o,b+o,i),h(u-o,s-o,i),h(m+o,s-o,i)],M=[[c[0],c[1],c[2],c[3]],[d[0],d[1],c[1],c[0]],[d[1],d[2],c[2],c[1]],[d[2],d[3],c[3],c[2]],[d[3],d[0],c[0],c[3]]],f=[],x=[],_={x:0,y:0,z:0};_[a]=r;const w=(v,p)=>[v[0]-p[0],v[1]-p[1],v[2]-p[2]],z=(v,p)=>[v[1]*p[2]-v[2]*p[1],v[2]*p[0]-v[0]*p[2],v[0]*p[1]-v[1]*p[0]],T=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2,(c[0][2]+c[2][2])/2];for(const v of M){let p=z(w(v[1],v[0]),w(v[2],v[0]));const C=[(v[0][0]+v[2][0])/2,(v[0][1]+v[2][1])/2,(v[0][2]+v[2][2])/2],y=w(C,[T[0]-_.x*i,T[1]-_.y*i,T[2]-_.z*i]);let g=[0,1,2,0,2,3];p[0]*y[0]+p[1]*y[1]+p[2]*y[2]<0&&(g=[0,2,1,0,3,2],p=p.map(O=>-O));const K=Math.hypot(...p)||1;for(const O of g)f.push(...v[O]),x.push(p[0]/K,p[1]/K,p[2]/K)}const N=new Pe;return N.setAttribute("position",new oe(f,3)),N.setAttribute("normal",new oe(x,3)),N}function ze(t,e,a,r,l,k){const i=Math.max(0,Math.min(l,(e-t)/2-1e-4,(r-a)/2-1e-4)),o=[],n=[[e-i,a+i,-Math.PI/2],[e-i,r-i,0],[t+i,r-i,Math.PI/2],[t+i,a+i,Math.PI]];for(const[m,u,b]of n)for(let s=0;s<=k;s++){const h=b+s/k*Math.PI/2;o.push([m+i*Math.cos(h),u+i*Math.sin(h)])}return o}function Ta(t,e,{r:a=Ge.plate,seg:r=2}={}){const[l,k,i,o]=se[t.side],n=J.plate,m=J.bevel*1.6,u=k>0?e[l+"0"]:e[l+"1"],b=e[i+"0"],s=e[i+"1"],h=e[o+"0"],d=e[o+"1"],c=(R,A,S)=>{const P={x:0,y:0,z:0};return P[i]=R,P[o]=A,P[l]=u+k*S,new G(P.x,P.y,P.z)},M=ze(b,s,h,d,a,r).map(([R,A])=>c(R,A,0)),f=ze(b+m,s-m,h+m,d-m,Math.max(.005,a-m),r).map(([R,A])=>c(R,A,n)),x=(b+s)/2,_=(h+d)/2,w=c(x,_,n);c(x,_,n+1);const z=[],T=M.length;for(let R=0;R<T;R++){const A=(R+1)%T;z.push([w,f[R],f[A]],[M[R],M[A],f[A]],[M[R],f[A],f[R]])}const N=[],v=[],p=new G,C=new G,y=new G,g=new G,K=new G;for(let[R,A,S]of z){y.crossVectors(p.subVectors(A,R),C.subVectors(S,R)).normalize(),g.copy(R).add(A).add(S).divideScalar(3),K.subVectors(g,c(x,_,-1)),y.dot(K)<0&&([A,S]=[S,A],y.negate());for(const P of[R,A,S])N.push(P.x,P.y,P.z),v.push(y.x,y.y,y.z)}const O=new Pe;return O.setAttribute("position",new oe(N,3)),O.setAttribute("normal",new oe(v,3)),O}function Na(t,e,a,r,l){const k=a.x1-a.x0,i=a.y1-a.y0,o=a.z1-a.z0,n=(a.x0+a.x1)/2,m=(a.y0+a.y1)/2,u=(a.z0+a.z1)/2,b=l==="phone"?Ra(r,a):Ta(r,a),s=b.attributes.position.count,h=new Float32Array(s*3),d=new Float32Array(s*3);for(let c=0;c<s;c++)h.set([k/2,i/2,o/2],c*3),d.set([n,m,u],c*3);b.setAttribute("aMkHalf",new ve(h,3)),b.setAttribute("aMkMid",new ve(d,3)),t.add("mk_plate_"+e,b)}function Sa(t,e=0,a=.35){if(!"WESN".includes(t.side)||t.hull||ue(t.id+":"+e)>=a)return null;const l=ye[Math.floor(ue(t.id+"#"+e)*ye.length)];return l==="screen"&&t.v0<1.2?"label":l==="handle"&&t.v0>1.6?"vent":l}function Pa(t,{tiles:e=[],open:a=new Set,dado:r=.9,seed:l=0,density:k=.35,screens:i=null,keepOpen:o=!1,gap:n=.01,tier:m="desktop",keyOf:u=null}={}){const b=J.plate,s=n,h={plates:0,vent:0,handle:0,label:0,screen:0};let d=0;for(const c of e){if(c.hull||a.has(c.id)&&!o)continue;const M="WESN".includes(c.side),f=M?Math.max(c.v0,r+.03):c.v0,x=c.v1;if(x-f<J.minV)continue;const _=u?u(c):M?"wall":c.side==="C"?"ceil":"floor";Na(t,_,j(c,c.u0+s,c.u1-s,f+s,x-s,0,b),c,m),h.plates++;const w=M&&f===c.v0?Sa(c,l,k):null;if(!w)continue;const z=(c.u0+c.u1)/2,T=(f+x)/2,N=c.u1-c.u0-.16,v=x-f-.16;if(w==="vent"){Y(t,"steelDark",j(c,z-N/2+.03,z+N/2-.03,T-v*.3,T+v*.3,b-.004,b+.001),{bevel:0});for(let p=0;p<5;p++){const C=T-v*.3+(p+.5)*v*.6/5;Y(t,"steel",j(c,z-N/2+.04,z+N/2-.04,C-.009,C+.009,b,b+.012),{bevel:0})}for(const p of[-1,1])Y(t,"steel",j(c,z+p*(N/2-.015)-.015,z+p*(N/2-.015)+.015,T-v*.32,T+v*.32,b,b+.016),{bevel:0})}else if(w==="handle"){const p=z+N*.35,C=ge(.012,.26,10),y=ge(.009,.05,8).rotateX(Math.PI/2);t.add("steel",te(C,c,p,T,b+.042));for(const g of[-1,1])t.add("steelDark",te(y.clone().translate(0,g*.1,.02),c,p,T,b))}else if(w==="label"){const p=c.u0+.12+.11,C=x-.12-.05,y=ue(c.id+"c")<.5?"yellow":"white";Y(t,y,j(c,p-.11,p+.11,C-.045,C+.045,b,b+.003),{bevel:0});for(const g of[-1,1])Y(t,"steelDark",j(c,p+g*.09-.006,p+g*.09+.006,C-.006,C+.006,b+.003,b+.006),{bevel:0})}else if(w==="screen"&&i){const p=Math.min(.34,N),C=Math.min(.2,v),y=za(p,C,{band:.025,depth:.02,r:.02,seg:3});t.add("steelDark",te(y.frame,c,z,T,b)),t.add("steelDark",te(y.cornerFill,c,z,T,b+.008)),t.add("mk_screen",i.quad(c,z,T,p,C,b+.01,d++%Aa))}else continue;h[w]++}return h}const Oa=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return(e>>>0)/4294967296};function ne(t,e,a){let r=[[t,e]];for(const[l,k]of a)r=r.flatMap(([i,o])=>k<=i||l>=o?[[i,o]]:[[i,Math.min(o,l)],[Math.max(i,k),o]].filter(([n,m])=>m-n>1e-6));return r}function Ka(t=ee,e,a=V){const r=e.width,l=e.sizes,k=e.minW,i=[],o=(n,m,u,b,s,h,d,c)=>{let M=h,f=0;for(;M<d-1e-6;){const x=f===0&&m%2?l[0]/2:l[Math.floor(Oa(`${n}:${m}:${u}:${f}`)*l.length)],_=d-(M+x)<k?d:Math.min(d,M+x);_-M>=k&&i.push({id:`${n}.${m}.${u}.${f}`,side:"F",x:0,y:c+(e.under||0),z:0,u0:b,u1:s,v0:M,v1:_}),f++,M=_}};for(const[n,m,u,b,s,h]of t){if(!(e.roofs||[]).includes(n))continue;let d=0;for(let c=m;c<u-1e-6;c+=r,d++){const M=u-(c+r)<k?u:Math.min(u,c+r);if(M-c<k)continue;if((a?ne(c,M,[[a.x0,a.x1]]):[[c,M]]).forEach(([x,_],w)=>{_-x>=k&&o(n,d,"o"+w,x,_,b,s,h)}),a&&c<a.x1&&M>a.x0){const x=Math.max(c,a.x0),_=Math.min(M,a.x1);_-x>=k&&ne(b,s,[[a.z0,a.z1]]).forEach(([w,z],T)=>o(n,d,"c"+T,x,_,w,z,h))}}}return i}function Ea(t,e,a){for(const[l,k,i,o,n,m]of ee){if(!(e.roofs||[]).includes(l)||!e.under)continue;const u=k+.01,b=i-.01,s=o+.01,h=n-.01,d=a?ne(u,b,[[a.x0,a.x1]]):[[u,b]];for(const[c,M]of d)t.slab(e.underKey,c,m,s,M,m+e.under,h,{bevel:0});if(a&&u<a.x1&&b>a.x0)for(const[c,M]of ne(s,h,[[a.z0,a.z1]]))t.slab(e.underKey,Math.max(u,a.x0),m,c,Math.min(b,a.x1),m+e.under,M,{bevel:0})}}function Da(t,e,{tier:a="desktop"}={}){const r=Ka(ee,e,V);return Ea(t,e,V),{...Pa(t,{tiles:r,density:0,gap:e.gap,tier:a,keyOf:()=>e.key}),tiles:r.length}}const B={r:.016,h:.075,post:.028},Ae={h:.03},de={s:.6,rim:.05,t:.02};function Ce(t,e,a,r,l,k,i,o){const n=Math.max(2,Math.round(i/.4)+1),m=k==="x"?[1,0]:[0,1],u=c=>[a+m[0]*(c-i/2),l+m[1]*(c-i/2)];for(let c=0;c<n;c++){const[M,f]=u(i*c/(n-1));t.box(e,M,r+B.h/2,f,B.post,B.h,B.post,{bevel:0})}const[b,s]=u(0),[h,d]=u(i);t.pipe(e,[b,r+B.h,s],[h,r+B.h,d],B.r,{seg:6}),o.push({kind:"handrail",at:[a,r+B.h,l]})}function Wa(t,e,a,r,l,k,i){t.pipe(e.cable,a,r,l,{seg:6});const o=Math.hypot(r[0]-a[0],r[1]-a[1],r[2]-a[2]),n=Math.max(1,Math.floor(o/k));for(let m=0;m<=n;m++){const u=m/n,b=[a[0]+(r[0]-a[0])*u,a[1]+(r[1]-a[1])*u,a[2]+(r[2]-a[2])*u],s=Math.abs(r[0]-a[0])>Math.abs(r[2]-a[2]);t.box(e.clamp,b[0],b[1],b[2],s?Ae.h:l*2+.02,l*2+.02,s?l*2+.02:Ae.h,{bevel:0}),i.push({kind:"clamp",at:b})}}function Ga(t,e,a,r,l,k){const i=de.s,o=de.rim,n=de.t;for(const[m,u,b,s]of[[a,l-i/2+o/2,i,o],[a,l+i/2-o/2,i,o],[a-i/2+o/2,l,o,i-2*o],[a+i/2-o/2,l,o,i-2*o]])t.box(e.frame,m,r+n/2,u,b,n,s,{bevel:0});t.box(e.lid,a,r+n*.35,l,i-2*o,n*.7,i-2*o,{bevel:0}),t.pipe(e.handle,[a-.1,r+n+.03,l],[a+.1,r+n+.03,l],.01,{seg:5});for(const m of[-1,1])t.box(e.handle,a+m*.1,r+n+.015,l,.015,.03,.015,{bevel:0});for(const[m,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(e.frame,a+m*(i/2-o/2),r+n+.004,l+u*(i/2-o/2),.02,.008,.02,{bevel:0});k.push({kind:"hatch",at:[a,r+n,l]})}function Ha(t,e,a,r,l,k){t.add(e.body,new Qe(.055,.055,.14,10),t.mtx(a,r+.02,l)),t.pipe(e.body,[a,r+.09,l],[a,r+.17,l],.012,{seg:6}),t.add(e.wheel,new Ye(.075,.011,5,14),t.mtx(a,r+.17,l,Math.PI/2,0,0)),k.push({kind:"valve",at:[a,r+.17,l]})}function Fa(t,e,a){const r=[],l=Object.fromEntries(ee.map(o=>[o[0],o[5]+(a?(a.under||0)+.006:0)])),k=Object.fromEntries(ee.map(o=>[o[0],o]));for(const o of e.cables||[])Wa(t,e.keys,o.from,o.to,o.r,o.step,r);for(const o of e.handrails||[])Ce(t,e.keys.rail,o.at[0],o.at[1],o.at[2],o.ax,o.len,r);const i=e.roofRails;if(i)for(const o of i.roofs){const[,n,m,u,b]=k[o],s=l[o],h=b-u>=m-n,[d,c,M,f]=h?[u,b,n,m]:[n,m,u,b];for(const x of[M+i.inset,f-i.inset])for(let _=d+i.step/2;_<c-i.len/2;_+=i.step){const[w,z]=h?[x,_]:[_,x];V&&w>V.x0-.5&&w<V.x1+.5&&z>V.z0-.5&&z<V.z1+.5||Ce(t,e.keys.rail,w,s,z,h?"z":"x",i.len,r)}}for(const o of e.hatches||[])Ga(t,e.keys,o.at[0],o.roof?l[o.roof]:o.at[1],o.at[2],r);for(const o of e.valves||[])Ha(t,e.keys,o.at[0],o.at[1],o.at[2],r);return r}const Ba="drift.station/0",Ia={wall:"thermal_paint",ceil:"anodized_panel",white:"thermal_paint:sun",wallDark:"anodized_panel",steelDark:"anodized_panel",steel:"anodized_panel:light",floor:"steel_tread",orange:"paint_worn_ochre",clothWarm:"mli_silver",cloth:"mli_silver",yellow:"paint_worn_ochre:yellow",red:"paint_worn_ochre:red",teal:"paint_worn_teal",rubber:"cable_braid",copper:"steel_bare:copper",bronze:"steel_bare:bronze",weld:"steel_bare:weld",pad:"rubber:pad"},Va=[{id:"outer_hatch",at:[0,1.1,6.85],r:.6},{id:"rail_w",at:[-2.3,1.06,7.4],r:.5},{id:"rail_e",at:[2.3,1.06,7.4],r:.5}],La={key:"wall",width:1.2,sizes:[2.4,1.2],gap:.03,minW:.3,roofs:["airlock","corridor","hab","comm","mind","big","gallery"],under:.025,underKey:"steelDark"},Ua={keys:{rail:"yellow",cable:"rubber",clamp:"steel",frame:"steelDark",lid:"wallDark",handle:"steel",body:"steelDark",wheel:"red"},cables:[{id:"hullE",from:[2.36,.97,7.4],to:[2.36,.97,22.9],r:.02,step:.5},{id:"hullW",from:[-2.36,.97,7.4],to:[-2.36,.97,22.9],r:.02,step:.5},{id:"evaE",from:[24.97,6.98,-31.2],to:[24.97,6.98,-16.8],r:.02,step:.5},{id:"evaS",from:[9.2,6.98,-31.37],to:[24.8,6.98,-31.37],r:.02,step:.5}],handrails:[{id:"hatchA",at:[12.5,6,-28.75],ax:"x",len:.8},{id:"hatchB",at:[20.5,6,-28.75],ax:"x",len:.8},{id:"service",at:[10.7,6,-22.2],ax:"x",len:.8}],roofRails:{roofs:["airlock","corridor","hab","comm","gallery"],step:3,len:1,inset:.35},hatches:[{id:"corridorN",roof:"corridor",at:[1.3,0,-20]},{id:"corridorS",roof:"corridor",at:[1.3,0,-34]},{id:"hab",roof:"hab",at:[6,0,-11]},{id:"gallery",roof:"gallery",at:[32.4,0,-24]},{id:"airlock",roof:"airlock",at:[0,0,3.5]}],valves:[{id:"pipeA",at:[-1.2,3.75,-10]},{id:"pipeB",at:[-1.2,3.75,-30]},{id:"facade",at:[-1.4,3.1,7.02]}]},qa={cams:{deck:3,slope:3,rig:12,spot:12},views:[{id:"roof",x:0,y:7,z:-2,yaw:0,pitch:-.5,min:12}]},I={schema:Ba,materials:Ia,touch:Va,sheathing:La,details:Ua,gate:qa};function Ja({tier:t="desktop",base:e="",details:a=!0}={}){const{map:r,bad:l}=We(W,I);if(l.length)throw new Error("станция: "+l.join("; "));const k=t==="desktop"?"desktop":"phone",i=xa({tier:k,base:e,touch:(I.touch||[]).map(s=>[s.at[0],s.at[1],s.at[2],s.r])}),o=[...new Set(Object.values(r).map(s=>s.name))],n=i.levelMats(o);for(const s of Object.values(n)){const h=s.userData.mk;h&&h.uRoomMin&&(h.uRoomMin.value.set(-1e4,-1e4,-1e4),h.uRoomMax.value.set(1e4,1e4,1e4))}const m={};for(const[s,h]of Object.entries(ga(W,I)))m[s]=[h[0],new Z(h[1]).getHex()];Object.assign(m,we(m));for(const s of Object.keys(we(m)))n[s]=n[m[s.slice(9)][0]];const u=class extends Ze{constructor(s={}){super({...s,tints:m})}};function b(){if(!I.sheathing)return null;const s=new u,h=Da(s,I.sheathing,{tier:k}),d=I.details&&a?Fa(s,I.details,I.sheathing):[],c=s.build(n,{shadows:!1});return c.userData.room="outside",c.name="hullSheets",{group:c,stat:h,details:d}}return{mk:i,mats:n,tints:m,Builder:u,dress:b,names:()=>o.slice(),ready:()=>i.ready(),tier:k}}export{I as STATION,Ja as makeHull};
