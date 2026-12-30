/*

This is a JavaScript file you can edit to add custom markers to the map.
uNmINeD does not overwrite this file during map generation.

Steps:

    1. Edit this file using Notepad or a code editor (do not use document editors like Microsoft Word)
    2. Change the line "isEnabled: false," to "isEnabled: true," to display the markers
    3. Change or remove the example markers
    4. Add your own markers

Marker format:

    {
        x: X coordinate of the marker (in Minecraft block units),
        z: Z coordinate of the marker (in Minecraft block units),
        image: marker image URL to display (in quotes),
        imageScale: scale of the image (e.g. 1 = display full size, 0.5 = display half size),
        imageAnchor: [0.5, 1] means the tip of the pin is at the center-bottom of the image (see OpenLayers documentation for more info),
        text: marker text do display (in quotes),
        textColor: text color in HTML/CSS format (in quotes),
        offsetX: horizontal pixel offset of the text,
        offsetY: vertical pixel offset of the text,
        font: text font in HTML/CSS format (in quotes),
    },

Things to keep in mind:

* There are opening and closing brackets for each marker "{" and "}"
* Property names are case sensitive (i.e. "textColor" is okay, "TextColor" is not)
* There is a comma (",") at the end of each line except the opening brackets ("{")


Adding new markers:
You can use https://mapmarker.io/editor to generate custom pin images.
Use the imageScale property if the pin image is too large.

For concerns to keeping map markers consistent where they should, the following is recommended:
* map marker style: awesome (shape of the marker)
* icon style: fontawesome (style of icon)
* marker size: 42px
* content size: 15px
* marker shadow: elipsis
* resolution: 2x

An alternative to mapmarker.io is Geoapify. The above settings should be already defined at: 
https://apidocs.geoapify.com/playground/icon?type=awesome&icon=home&size=42&contentSize=15&color=%2306ab7e



*/

const PINS = {
    base: { image: 'player-base.png', name: "Player base" },
    farm: { image: 'farm.png', name: "Farm" },
    netherice: { image: 'netherice-stop.png', name: "NICE stop" },
    subway: { image: 'subway-stop.png', name: "Subway stop" },
    village: { image: 'village.png', name: "Village" },
    other: { image: 'other.png', name: "Miscellaneous" },
    trialChamber: { image: 'trial-chamber.png', name: "Trial chamber" },
    disassembledTrialChamber: { image: 'disassembled-chambers.png', name: "Dismanteled trial chamber" },
    ancientCity: {image: 'ancient_city.png', name: "Ancient City"},
}

const point = (data) => {
    return {
        image: PINS[data.type]?.image || 'other.png',
        imageScale: 0.4,
        textColor: "white",
        offsetX: 0,
        offsetY: 30,
        font: "12px arial,sans serif",
        ...data,
    };
}

UnminedCustomMarkers = {

    isEnabled: true,

    markers: [

        // Example 1: Simple marker
        // {
        //     x: -200,
        //     z: -200,
        //     image: "custom.pin.png",
        //     imageAnchor: [0.5, 1],
        //     imageScale: 0.5,
        // },

        // Example 2: Marker with text
        // {
        //     x: 0,
        //     z: 0,
        //     image: "custom.pin.png",
        //     imageAnchor: [0.5, 1],
        //     imageScale: 0.5,
        //     text: "Marker with text",
        //     textColor: "red",
        //     offsetX: 0,
        //     offsetY: 20,
        //     font: "bold 20px Calibri,sans serif",
        // },

        // Example 3: Text only
        // {
        //     x: 200,
        //     z: 200,
        //     text: "Text only",
        //     textColor: "yellow",
        //     offsetX: 0,
        //     offsetY: 0,
        //     font: "bold 50px Calibri,sans serif",
        // },

        // add your markers here
        point({
            x: 0,
            z: 0,
            text: "World Spawn\nshulker farm\nand subway",
            type: 'subway',
        }),
        point({
            x: -131,
            z: 83,
            text: "Abu Simba",
            type: '',
        }),
        point({
            x: 189,
            z: 127,
            text: "The first village",
            type: 'village',
        }),
        point({
            x: 0,
            z: 320,
            text: "HappyLlama999's cobblestone\ncastle complex",
            type: 'base',
        }),
        point({
            x: 30,
            z: -170,
            text: "PaleBlueDot's\nbase",
            type: 'base',
        }),
        point({
            x: -36,
            z: -171,
            text: "Kivee73's\nbase",
            type: 'base',
        }),
        point({
            x: 191,
            z: -72,
            text: "knipetang's\ntreehouse",
            type: 'base',
        }),
        point({
            x: 223,
            z: 72,
            text: "knipetang's\nhouse",
            type: 'base',
        }),
        point({
            x: -230,
            z: 10,
            text: "Village\nsubway",
            type: 'subway',
        }),
        point({
            x: -48,
            z: -322,
            text: "digitalsadhu's\nisland farm",
            type: 'farm',
        }),
        point({
            x: -214,
            z: 87,
            text: "digitalsadhu's\nnz house replica",
            type: 'base',
        }),
        point({
            x: -357,
            z: 5,
            text: "SlipperyButton's\nbase",
            type: 'base',
        }),
        point({
            x: -93,
            z: -78,
            text: "PaleBlueDot's\njapanese house",
            type: ''
        }),
        point({
            x: -197,
            z: -78,
            text: "Daveflave's base",
            type: 'base',
        }),
        point({
            x: -199,
            z: -381,
            text: "Daveflave's\niron and gold\nfarm",
            type: 'farm',
        }),
        point({
            x: -841,
            z: 1081,
            text: "Turtle farm",
            type: 'farm',
        }),
        point({
            x: 292,
            z: 1790,
            text: "Redstone farm",
            type: 'farm',
        }),
        point({
            x: -7450,
            z: 578,
            text: "Raid farm",
            type: 'farm',
        }),
        point({
            x: 185,
            z: 308,
            text: "kivee73's\nmodern\nhouse",
            type: 'base',
        }),
        point({
            x: -865,
            z: -819,
            text: "PaleBlueBlot's\nprismarine\nfarm",
            type: 'farm',
        }),
        point({
            x: -630,
            z: -205,
            text: "SlipperyButtons's\nisland",
            type: '',
        }),
        point({
            x: -304,
            z: -142,
            text: "Floating\nislands",
            type: '',
        }),
        point({
            x: -334,
            z: -86,
            text: "Underwater\narena",
            type: '',
        }),
        point({
            x: -460,
            z: 149,
            text: "Hotflash's\nbase",
            type: 'base',
        }),
        point({
            x: -711,
            z: 130,
            text: "Hotflash's\ngunpowder/iron\nfarm",
            type: 'farm',
        }),
        point({
            x: 17,
            z: 157,
            text: "Flucky\nthe duck",
            type: '',
        }),
        point({
            x: -285,
            z: 92,
            text: "Most\nAwesome\nVillage",
            type: 'village',
        }),
        point({
            x: -243,
            z: 229,
            text: "MJS166's\nwizard's\ntower",
            type: '',
        }),
        point({
            x: -200,
            z: 197,
            text: "MJS166's\nbase",
            type: 'base',
        }),
        point({
            x: -128,
            z: 213,
            text: "Tiny\nwee\ncastle",
            type: '',
        }),
        point({
            x: 343,
            z: 690,
            text: "The\nend\nportal",
            type: '',
        }),
        point({
            x: -368,
            z: 890,
            text: "The wither\nkilling fields",
            type: '',
        }),
        point({
            x: -211,
            z: -605,
            text: "Island life\nsubway stop\nmake your dreams\na reality",
            type: 'subway',
        }),
        point({
            x: -277,
            z: -18,
            text: "digitalsadhu's\nunderwater\nbase",
            type: 'base',
        }),
        point({
            x: -243,
            z: -17,
            text: "lighthouse\nof\ndreams",
            type: '',
        }),
        point({
            x: -138,
            z: 565,
            text: "Happypig102's\nbase",
            type: 'base',
        }),
        point({
            x: -333,
            z: -849,
            text: "BamseJoM's\nbase",
            type: 'base',
        }),
        point({
            x: -120,
            z: 3004,
            text: "South",
            type: 'netherice',
        }),
        point({
            x: -109,
            z: 5298,
            text: "Great Southern Ocean",
            type: 'netherice',
        }),
        point({
            x: -2744,
            z: 9621,
            text: "Lost Ruins",
            type: 'netherice',
        }),
        point({
            x: -194,
            z: 9394,
            text: "Ayqantiphen",
            type: 'netherice',
        }),
        point({
            x: 5891,
            z: 5124,
            text: "The Forgotten Forest",
            type: 'netherice',
        }),
        point({
            x: -5085,
            z: 5258,
            text: "The Forbidden Lands",
            type: 'netherice',
        }),
        point({
            x: -3501,
            z: 3051,
            text: "Kensington Falls",
            type: 'netherice',
        }),
        point({
            x: -926,
            z: -2841,
            text: "Northern Ocean",
            type: 'netherice',
        }),
        point({
            x: -108,
            z: -7407,
            text: "The Northern Frontier",
            type: 'netherice',
        }),
        point({
            x: 1742,
            z: 319,
            text: "East",
            type: 'netherice',
        }),
        point({
            x: 5799,
            z: 290,
            text: "Razorback Hills",
            type: 'netherice',
        }),
        point({
            x: 5837,
            z: 3825,
            text: "Principalities of Shar",
            type: 'netherice',
        }),
        point({
            x: -3309,
            z: 311,
            text: "West",
            type: 'netherice',
        }),
        point({
            x: -5928,
            z: 299,
            text: "Westerly Rock",
            type: 'netherice',
        }),
        point({
            x: -5961,
            z: -3106,
            text: "Westport",
            type: 'netherice',
        }),
        point({
            x: -2973,
            z: -1011,
            type: 'trialChamber',
        }),
        point({
            x: -7458,
            z: 558,
            text: "Acazniac Tribase",
            type: 'netherice',
        }),
        point({
            x: -5220,
            z: 1195,
            type: 'trialChamber',
        }),
        point({
            x: -7390,
            z: -280,
            type: 'trialChamber',
        }),
        point({
            x: -10880,
            z: -240,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: 3370,
            z: 630,
            type: 'trialChamber',
        }),
        point({
            x: 2360,
            z: 100,
            type: 'trialChamber',
        }),
        point({
            x: 2735,
            z: 2990,
            type: 'trialChamber',
        }),
        point({
            x: 1280,
            z: -7282,
            type: 'trialChamber',
        }),
        point({
            x: 5635,
            z: -7366,
            type: 'trialChamber',
        }),
        point({
            x: 2900,
            z: 4114,
            type: 'trialChamber',
        }),
        point({
            x: 1090,
            z: 2735,
            text: "dismantled\ntrial\nchamber",
            type: 'disassembledTrialChamber',
        }),
        point({
            x: -4054,
            z: -5246,
            text: "dismantled\ntrial\nchamber",
            type: 'disassembledTrialChamber',
        }),
        point({
            x: -296,
            z: 435,
            text: "Richie's\nOslo\nApartment",
            type: 'base',
        }),
        point({
            x: 190,
            z: -161,
            text: "The End Observatory",
            type: "",
        }),
        point({
            x: -293,
            z: 733,
            text: "Villager breeder",
            type: "farm",
        }),
        point({
            x: -41,
            z: -414,
            text: "Glow Squid farm",
            type: "farm",
        }),
        point({
            x: 2983,
            z: -2450,
            type: "village",
            text: "Poppy village",
        }),
        point({
            x: -2028,
            z: 5271,
            type: "",
            text: "Pink flower",
        }),
        point({
            x: -789,
            z: 1232,
            type: "",
            text: "Star trader (Y320)",
        }),
        point({
            x: -325,
            z: -555,
            type: "farm",
            text: "Most Awesome\nMycelium Manufactorium",
        }),
        point({
            x: 6189,
            z: -3644,
            type: "",
            text: "Sulfur Caves",
        }),
        point({
            x: 7739,
            z: -3610,
            type: "",
            text: "Floating half-a-ship",
        }),
        point({
            x: -5216,
            z: 9832,
            type: "",
            text: "Sulfur Caves",
        }),
        point({
            x: -367,
            z: -738,
            type: "farm",
            text: "Villager trading hall",
        }),
        point({
            x: -793,
            z: 6579,
            text: "Breeze trial chamber farm",
            type: "farm",
        }),
        point({
            x: -2949,
            z: 6701,
            text: "",
            type: "trialChamber",
        }),
        point({
            x: -1543,
            z: 6236,
            text: "",
            type: "trialChamber",
        }),
        point({
            x: -2815,
            z: 9632,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -8766,
            z: 11281,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -6660,
            z: 11025,
            text: "DFT Ospedalshytta",
            type: 'other',
        }),
         point({
            x: -6483,
            z: 2639,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -9075,
            z: -3473,
            text: "",
            type: 'ancientCity',
        }),
         point({
            x: -7954,
            z: -3775,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -8331,
            z: -3027,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -6470,
            z: 11070,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -6568,
            z: 9942,
            text: "",
            type: 'ancientCity',
        }),
        point({
            x: -1068,
            z: 8335,
            text: "",
            type: "trialChamber",
        }),
        point({
            x: 2736,
            z: -2991,
            text: "",
            type: "trialChamber",
        }),
        point({
            x: 6076,
            z: -2308,
            text: "Mining desert",
            type: 'other',
        }),
        point({
            x: 6000,
            z: -2000,
            text: "Mining mesa",
            type: 'other',
        }),
        point({
            x: 5820,
            z: -2580,
            text: "Far Away",
            type: 'netherice',
        }),
        point({
            x: -6557,
            z: 10984,
            text: "",
            type: "trialChamber",
        }),
        point({
            x: -344,
            z: 91,
            text: "Casa Nostrillo",
            type: "farm",
        }),
        point({
            x: 339,
            z: 647,
            text: "Endville",
            type: "Village",
        }),
        point({
            x: -829,
            z: 1059,
            text: "S.S. Seagrass",
            type: "farm",
        }),
        point({
            x: 2267,
            z: 5257,
            text: "Myceliapagos",
            type: 'netherice',
        }),
        // do not delete the following two closing brackets
    ]
}

