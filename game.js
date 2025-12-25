// ====================================
// 逃げろ！青鬼屋敷 - メインゲームコード
// ====================================

// ===== 画像リソース =====
const images = {
    player: new Image(),
    oni: new Image(),
    floor: new Image(),
    // 家具
    bed: new Image(),
    sofa: new Image(),
    table: new Image(),
    shelf: new Image(),
    bathtub: new Image(),
    fridge: new Image(),
    // ドア
    doorOpen: new Image(),
    doorClose: new Image(),
    doorGoal: new Image(),
    // ロッカー
    lockerNoHide: new Image(),
    lockerHide: new Image(),
    // 装飾タイル
    blood: new Image(),
    web: new Image(),
    plant: new Image(),
    // 鍵
    key: new Image(),
    loaded: 0,
    total: 18
};

// 画像を読み込む
function loadImages(callback) {
    const onLoad = () => {
        images.loaded++;
        if (images.loaded >= images.total) {
            // 白い背景を透過処理（冷蔵庫は白いので除外）
            images.player = removeWhiteBackground(images.player);
            images.oni = removeWhiteBackground(images.oni);
            images.bed = removeWhiteBackground(images.bed);
            images.sofa = removeWhiteBackground(images.sofa);
            images.table = removeWhiteBackground(images.table);
            images.shelf = removeWhiteBackground(images.shelf);
            images.bathtub = removeWhiteBackground(images.bathtub);
            images.fridge = removeWhiteBackground(images.fridge);
            images.doorOpen = removeWhiteBackground(images.doorOpen);
            images.doorClose = removeWhiteBackground(images.doorClose);
            images.doorGoal = removeWhiteBackground(images.doorGoal);
            images.lockerNoHide = removeWhiteBackground(images.lockerNoHide);
            images.lockerHide = removeWhiteBackground(images.lockerHide);
            images.blood = removeWhiteBackground(images.blood);
            images.web = removeWhiteBackground(images.web);
            images.plant = removeWhiteBackground(images.plant);
            images.key = removeWhiteBackground(images.key);
            callback();
        }
    };
    
    // 基本
    images.player.onload = onLoad;
    images.oni.onload = onLoad;
    images.floor.onload = onLoad;
    // 家具
    images.bed.onload = onLoad;
    images.sofa.onload = onLoad;
    images.table.onload = onLoad;
    images.shelf.onload = onLoad;
    images.bathtub.onload = onLoad;
    images.fridge.onload = onLoad;
    images.doorOpen.onload = onLoad;
    images.doorClose.onload = onLoad;
    images.doorGoal.onload = onLoad;
    images.lockerNoHide.onload = onLoad;
    images.lockerHide.onload = onLoad;
    // 装飾タイル
    images.blood.onload = onLoad;
    images.web.onload = onLoad;
    images.plant.onload = onLoad;
    // 鍵
    images.key.onload = onLoad;
    
    // 画像パス設定
    images.player.src = 'images/player.png';
    images.oni.src = 'images/oni.png?' + Date.now();
    images.floor.src = 'images/floor.png';
    images.bed.src = 'images/bed.png';
    images.sofa.src = 'images/sofa.png';
    images.table.src = 'images/table.png';
    images.shelf.src = 'images/shelf.png';
    images.bathtub.src = 'images/bathtub.png';
    images.fridge.src = 'images/fridge.png';
    images.doorOpen.src = 'images/door_open.png';
    images.doorClose.src = 'images/door_close.png';
    images.doorGoal.src = 'images/door_goal.png';
    images.lockerNoHide.src = 'images/locker_nohide.png';
    images.lockerHide.src = 'images/locker_hide.png';
    images.blood.src = 'images/blood.png';
    images.web.src = 'images/web.png';
    images.plant.src = 'images/plant.png';
    images.key.src = 'images/key.png?' + Date.now();
}

// 白い背景を透明にする処理
function removeWhiteBackground(img) {
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // 白っぽいピクセル（グレー含む）を透明にする
    for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // 白〜薄いグレー（チェッカーボード模様も含む）を透明に
        if (r > 200 && g > 200 && b > 200) {
            data[i + 3] = 0; // アルファを0に
        }
        // チェッカーボードのグレー部分も透明に
        if (r > 180 && g > 180 && b > 180 && Math.abs(r - g) < 10 && Math.abs(g - b) < 10) {
            data[i + 3] = 0;
        }
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    // 新しいImageオブジェクトを作成
    const newImg = new Image();
    newImg.src = canvas.toDataURL();
    return newImg;
}

// ゲーム定数
const TILE_SIZE = 40;
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const COLS = CANVAS_WIDTH / TILE_SIZE;
const ROWS = CANVAS_HEIGHT / TILE_SIZE;

// タイルタイプ
const TILE = {
    FLOOR: 0,
    WALL: 1,
    DOOR: 2,
    DOOR_CLOSED: 3,
    STAIRS_DOWN: 4,
    STAIRS_UP: 5,
    KEY: 6,
    EXIT: 7,
    // 家具（大きいもの - 左上タイルのみ）
    BED: 10,          // 2x2タイル
    DESK: 11,         // 2x1タイル
    BOOKSHELF: 12,    // 1x1タイル
    CLOSET: 13,       // 2x1タイル
    SOFA: 14,         // 3x1タイル
    TABLE: 15,        // 2x2タイル
    BATHTUB: 16,      // 3x2タイル
    TOILET: 17,       // 1x1タイル
    KITCHEN_COUNTER: 18, // 1x1タイル
    FRIDGE: 19,       // 1x2タイル
    BOX: 20,          // 1x1タイル
    SHELF: 21,        // 1x1タイル
    SHOES: 22,        // 1x1タイル
    PLANT: 23,        // 1x1タイル
    // 家具の占有タイル（通れない床）
    FURNITURE_BLOCK: 30,
    // ロッカー（隠れられる）
    LOCKER: 31,
    // フェイクロッカー（入れない）
    LOCKER_FAKE: 32,
    // 装飾タイル（通れる）
    BLOOD: 33,
    WEB: 34
};

// ゲーム状態
let gameState = {
    currentFloor: 2,
    currentRoom: 'bedroom1',
    hasKey: false,
    gameOver: false,
    gameClear: false,
    startTime: null,
    doorStates: {}, // ドアの開閉状態
    isHiding: false, // ロッカーに隠れているか
    hideLockerPos: null, // 隠れているロッカーの位置
    // 吹き出し関連
    isDialogue: false, // 吹き出し表示中か
    dialogueIndex: 0,  // 現在の台詞番号
    canSkipDialogue: true // スペースキーで進められるか
};

// オープニングの台詞
const openingDialogues = [
    "I opened my eyes... I was in this building...",
    "I can't remember anything...",
    "...I hear something... somewhere...",
    "It's not a person...",
    "I have to get out of here... now..."
];

// プレイヤー
let player = {
    x: 3,
    y: 3,
    speed: 0.06,  // 遅くした
    size: 0.7
};

// 鬼（2階 - 物置スタート）
let oni = {
    x: 15,
    y: 10,
    speed: 0.14,  // 速くした
    size: 0.8,
    floor: 2,
    room: 'storage',
    chaseMode: true,
    lastMoveTime: 0,
    returningToStorage: false  // 物置に戻っている最中
};

// 鬼2（1階 - ゴールの部屋スタート）
let oni2 = {
    x: 5,
    y: 5,
    speed: 0.14,
    size: 0.8,
    floor: 1,
    room: 'entrance',
    chaseMode: true,
    lastMoveTime: 0,
    returningToStorage: false
};

// キー入力状態
const keys = {
    up: false,
    down: false,
    left: false,
    right: false,
    space: false
};

// 部屋データ定義
const rooms = {
    // 2階
    'bedroom1': {
        floor: 2,
        name: 'Bedroom 1',
        map: null,
        doors: {
            south: { toRoom: 'hallway2f', toX: 3, toY: 1 }
        }
    },
    'bedroom2': {
        floor: 2,
        name: 'Bedroom 2',
        map: null,
        doors: {
            south: { toRoom: 'hallway2f', toX: 7, toY: 1 }
        }
    },
    'study': {
        floor: 2,
        name: 'Study',
        map: null,
        hasKey: false, // ランダムで決定
        doors: {
            south: { toRoom: 'hallway2f', toX: 11, toY: 1 }
        }
    },
    'storage': {
        floor: 2,
        name: 'Storage',
        map: null,
        doors: {
            south: { toRoom: 'hallway2f', toX: 15, toY: 1 }
        }
    },
    'hallway2f': {
        floor: 2,
        name: '2F Hall',
        map: null,
        doors: {
            room1: { toRoom: 'bedroom1', toX: 5, toY: 8 },
            room2: { toRoom: 'bedroom2', toX: 5, toY: 8 },
            room3: { toRoom: 'study', toX: 5, toY: 8 },
            room4: { toRoom: 'storage', toX: 5, toY: 8 },
            bathroom: { toRoom: 'bathroom', toX: 5, toY: 1 },
            stairs: { toRoom: 'hallway1f', toX: 15, toY: 5, isStairs: true }
        }
    },
    'bathroom': {
        floor: 2,
        name: 'Bathroom',
        map: null,
        doors: {
            north: { toRoom: 'hallway2f', toX: 3, toY: 10 }
        }
    },
    'guestroom': {
        floor: 2,
        name: 'Guest Room',
        map: null,
        doors: {
            west: { toRoom: 'hallway2f', toX: 17, toY: 6 }
        }
    },
    // 1階
    'hallway1f': {
        floor: 1,
        name: '1F Hall',
        map: null,
        doors: {
            living: { toRoom: 'living', toX: 8, toY: 8 },
            kitchen: { toRoom: 'kitchen', toX: 8, toY: 8 },
            entrance: { toRoom: 'entrance', toX: 5, toY: 5 },
            stairs: { toRoom: 'hallway2f', toX: 15, toY: 5, isStairs: true }
        }
    },
    'living': {
        floor: 1,
        name: 'Living Room',
        map: null,
        doors: {
            south: { toRoom: 'hallway1f', toX: 5, toY: 1 }
        }
    },
    'kitchen': {
        floor: 1,
        name: 'Kitchen',
        map: null,
        hasKey: false, // ランダムで決定
        doors: {
            south: { toRoom: 'hallway1f', toX: 12, toY: 1 }
        }
    },
    'dining': {
        floor: 1,
        name: 'Dining Room',
        map: null,
        doors: {
            west: { toRoom: 'hallway1f', toX: 17, toY: 6 }
        }
    },
    'entrance': {
        floor: 1,
        name: 'Entrance',
        map: null,
        isExit: true,
        doors: {
            east: { toRoom: 'hallway1f', toX: 1, toY: 5 }
        }
    }
};

// マップ生成関数
function generateMaps() {
    // 寝室1（プレイヤースタート地点）- ベッド、棚、テーブル、ロッカー
    rooms['bedroom1'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 5, y: 9 },
        // ベッド 2x2
        { type: TILE.BED, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // 棚 2x2
        { type: TILE.SHELF, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 2 },
        // テーブル 2x2
        { type: TILE.TABLE, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 6 },
        // ロッカー 2x2（入れる）
        { type: TILE.LOCKER, x: 7, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 5 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 4, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 2 }
    ]);
    
    // 寝室2 - 別レイアウト
    rooms['bedroom2'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 5, y: 9 },
        // ベッド 2x2
        { type: TILE.BED, x: 5, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        // 棚 2x2（左上）
        { type: TILE.SHELF, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // テーブル 2x2（左下）
        { type: TILE.TABLE, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 6 },
        // フェイクロッカー 2x2（入れない）
        { type: TILE.LOCKER_FAKE, x: 7, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 5 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 3, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 2 }
    ]);
    
    // 書斎 - 本棚とテーブル
    rooms['study'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 5, y: 9 },
        // 棚 2x2（壁沿い左）
        { type: TILE.SHELF, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // 棚 2x2（壁沿い右）
        { type: TILE.SHELF, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 2 },
        // テーブル 2x2（中央下）
        { type: TILE.TABLE, x: 3, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 6 },
        // ロッカー 2x2
        { type: TILE.LOCKER, x: 4, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 5 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 7, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 6 }
    ]);
    
    // 物置（鬼スタート地点）- 箱と棚がたくさん（ドア周りは空ける）
    rooms['storage'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 5, y: 9 },
        // 棚 2x2（左上）
        { type: TILE.SHELF, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // 棚 2x2（右上）
        { type: TILE.SHELF, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 2 },
        // 箱（たくさん、ドアから離れた位置）
        { type: TILE.BOX, x: 4, y: 1 },
        { type: TILE.BOX, x: 1, y: 4 },
        { type: TILE.BOX, x: 3, y: 4 },
        { type: TILE.BOX, x: 7, y: 4 },
        { type: TILE.BOX, x: 1, y: 5 },
        { type: TILE.BOX, x: 2, y: 5 },
        { type: TILE.BOX, x: 7, y: 5 },
        { type: TILE.BOX, x: 1, y: 6 }
    ]);
    
    // 2階廊下
    rooms['hallway2f'].map = createHallway2F();
    
    // バスルーム - 浴槽と棚（ドア周りは空ける）
    rooms['bathroom'].map = createRoom(8, 8, [
        { type: TILE.DOOR, x: 4, y: 0 },
        // 浴槽 3x2（下側に配置）
        { type: TILE.BATHTUB, x: 1, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 5 },
        // 棚 2x2（左上、ドアから離れた場所）
        { type: TILE.SHELF, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 5, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 }
    ]);
    
    // 1階廊下
    rooms['hallway1f'].map = createHallway1F();
    
    // リビング - ソファとテーブル（家具多め、ドア周りは空ける）
    rooms['living'].map = createRoom(12, 10, [
        { type: TILE.DOOR, x: 6, y: 9 },
        // ソファ 3x2（左上）
        { type: TILE.SOFA, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 2 },
        // テーブル 2x2（中央）
        { type: TILE.TABLE, x: 4, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 5 },
        // 棚 2x2（右上）
        { type: TILE.SHELF, x: 7, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 2 },
        // ロッカー 2x2（入れる）
        { type: TILE.LOCKER, x: 9, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 10, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 9, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 10, y: 5 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 1, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 }
    ]);
    
    // 台所 - 棚、冷蔵庫、テーブル（家具多め、ドア周りは空ける）
    rooms['kitchen'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 5, y: 9 },
        // 棚 2x2（左上）
        { type: TILE.SHELF, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // 冷蔵庫 2x2（右上）
        { type: TILE.FRIDGE, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 2 },
        // テーブル 2x2（中央）
        { type: TILE.TABLE, x: 3, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 5 },
        // 棚 2x2（左側）
        { type: TILE.SHELF, x: 1, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 },
        // 箱（ドアから離れた位置）
        { type: TILE.BOX, x: 4, y: 1 },
        { type: TILE.BOX, x: 7, y: 4 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 7, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 8, y: 6 }
    ]);
    
    // ゲストルーム - ベッドと棚
    rooms['guestroom'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 0, y: 4 },
        // ベッド 2x2
        { type: TILE.BED, x: 5, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 5, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        // 棚 2x2
        { type: TILE.SHELF, x: 1, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 2 },
        // ロッカー 2x2（入れる）
        { type: TILE.LOCKER, x: 6, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 6 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 6 }
    ]);
    
    // ダイニング - テーブルと棚
    rooms['dining'].map = createRoom(10, 10, [
        { type: TILE.DOOR, x: 0, y: 4 },
        // テーブル 2x2（中央）
        { type: TILE.TABLE, x: 3, y: 3 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 3 },
        { type: TILE.FURNITURE_BLOCK, x: 3, y: 4 },
        { type: TILE.FURNITURE_BLOCK, x: 4, y: 4 },
        // 棚 2x2
        { type: TILE.SHELF, x: 6, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 1 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 2 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 2 },
        // フェイクロッカー 2x2（入れない）
        { type: TILE.LOCKER_FAKE, x: 1, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 1, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 2, y: 6 },
        // 観葉植物 2x2
        { type: TILE.PLANT, x: 6, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 5 },
        { type: TILE.FURNITURE_BLOCK, x: 6, y: 6 },
        { type: TILE.FURNITURE_BLOCK, x: 7, y: 6 }
    ]);
    
    // 玄関
    rooms['entrance'].map = createEntrance();
}

// 基本的な部屋を生成
function createRoom(width, height, features = []) {
    const map = [];
    for (let y = 0; y < ROWS; y++) {
        map[y] = [];
        for (let x = 0; x < COLS; x++) {
            // 部屋の範囲外は壁
            if (x < 2 || x >= width + 2 || y < 2 || y >= height + 2) {
                map[y][x] = TILE.WALL;
            }
            // 部屋の境界も壁
            else if (x === 2 || x === width + 1 || y === 2 || y === height + 1) {
                map[y][x] = TILE.WALL;
            }
            // 内部は床
            else {
                map[y][x] = TILE.FLOOR;
            }
        }
    }
    
    // 特徴を配置
    features.forEach(f => {
        if (f.y + 2 < ROWS && f.x + 2 < COLS) {
            map[f.y + 2][f.x + 2] = f.type;
        }
    });
    
    return map;
}

// 2階廊下
function createHallway2F() {
    const map = [];
    for (let y = 0; y < ROWS; y++) {
        map[y] = [];
        for (let x = 0; x < COLS; x++) {
            map[y][x] = TILE.WALL;
        }
    }
    
    // メイン廊下（横方向）- 幅を広げた（y: 4-9, 5タイル幅）
    for (let x = 1; x < 16; x++) {
        for (let y = 4; y < 9; y++) {
            map[y][x] = TILE.FLOOR;
        }
    }
    
    // L字部分（縦方向の廊下）- 幅を広げた
    for (let x = 12; x < 19; x++) {
        for (let y = 2; y < 12; y++) {
            map[y][x] = TILE.FLOOR;
        }
    }
    
    // 北側のドア（各部屋への入り口）
    map[4][3] = TILE.DOOR_CLOSED;  // 寝室1へ
    map[4][7] = TILE.DOOR_CLOSED;  // 寝室2へ
    map[4][11] = TILE.DOOR_CLOSED; // 書斎へ
    map[2][15] = TILE.DOOR_CLOSED; // 物置へ
    
    // 南側のドア
    map[8][3] = TILE.DOOR_CLOSED;  // バスルームへ
    
    // 東側のドア（ゲストルームへ）
    map[6][18] = TILE.DOOR_CLOSED;
    
    // 階段（L字の角付近）
    map[10][15] = TILE.STAIRS_DOWN;
    
    return map;
}

// 1階廊下
function createHallway1F() {
    const map = [];
    for (let y = 0; y < ROWS; y++) {
        map[y] = [];
        for (let x = 0; x < COLS; x++) {
            map[y][x] = TILE.WALL;
        }
    }
    
    // メイン廊下（横方向）- 幅を広げた（y: 4-9, 5タイル幅）
    for (let x = 1; x < 16; x++) {
        for (let y = 4; y < 9; y++) {
            map[y][x] = TILE.FLOOR;
        }
    }
    
    // L字部分（縦方向の廊下）- 幅を広げた
    for (let x = 12; x < 19; x++) {
        for (let y = 2; y < 12; y++) {
            map[y][x] = TILE.FLOOR;
        }
    }
    
    // 北側のドア
    map[4][5] = TILE.DOOR_CLOSED;   // リビングへ
    map[4][10] = TILE.DOOR_CLOSED;  // 台所へ
    
    // 西側 - 玄関への通路
    map[6][1] = TILE.DOOR_CLOSED;
    
    // 東側のドア（ダイニングへ）
    map[6][18] = TILE.DOOR_CLOSED;
    
    // 階段（L字の角付近）
    map[10][15] = TILE.STAIRS_UP;
    
    return map;
}

// 玄関
function createEntrance() {
    const map = [];
    for (let y = 0; y < ROWS; y++) {
        map[y] = [];
        for (let x = 0; x < COLS; x++) {
            map[y][x] = TILE.WALL;
        }
    }
    
    // 玄関ホール
    for (let x = 2; x < 10; x++) {
        for (let y = 3; y < 11; y++) {
            map[y][x] = TILE.FLOOR;
        }
    }
    
    // 東側ドア（廊下へ）
    map[7][9] = TILE.DOOR_CLOSED;
    
    // 脱出口（南側）
    map[10][5] = TILE.EXIT;
    
    // 観葉植物 2x2（左側）
    map[4][3] = TILE.PLANT;
    map[4][4] = TILE.FURNITURE_BLOCK;
    map[5][3] = TILE.FURNITURE_BLOCK;
    map[5][4] = TILE.FURNITURE_BLOCK;
    
    // 観葉植物 2x2（右側）
    map[4][7] = TILE.PLANT;
    map[4][8] = TILE.FURNITURE_BLOCK;
    map[5][7] = TILE.FURNITURE_BLOCK;
    map[5][8] = TILE.FURNITURE_BLOCK;
    
    return map;
}

// 血を配置
function placeDecorations() {
    const roomNames = Object.keys(rooms);
    
    roomNames.forEach(roomName => {
        const room = rooms[roomName];
        if (!room.map) return;
        
        const map = room.map;
        
        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                // 床タイルのみ置き換え対象
                if (map[y][x] !== TILE.FLOOR) continue;
                
                // 血：まばらに5%の確率
                if (Math.random() < 0.05) {
                    map[y][x] = TILE.BLOOD;
                }
            }
        }
    });
}

// 鍵の配置をランダムに決定
function placeKey() {
    // 主人公の初期位置（bedroom1）以外の全ての部屋からランダムに選ぶ
    const allRooms = Object.keys(rooms);
    const availableRooms = allRooms.filter(roomId => roomId !== 'bedroom1');
    const keyRoom = availableRooms[Math.floor(Math.random() * availableRooms.length)];
    
    rooms[keyRoom].hasKey = true;
    
    // マップ上に鍵を配置（部屋の中央付近）
    const map = rooms[keyRoom].map;
    map[5][5] = TILE.KEY;
}

// Canvas取得
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// 描画関数
function draw() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    const currentRoom = rooms[gameState.currentRoom];
    const map = currentRoom.map;
    
    // パス1: 床と壁を先に描画
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            const tile = map[y][x];
            // 床系のタイルを描画（血と蜘蛛の巣も含む）
            if (tile === TILE.FLOOR || tile === TILE.WALL || 
                tile === TILE.DOOR || tile === TILE.DOOR_CLOSED ||
                tile === TILE.STAIRS_DOWN || tile === TILE.STAIRS_UP ||
                tile === TILE.KEY || tile === TILE.EXIT ||
                tile === TILE.FURNITURE_BLOCK ||
                tile === TILE.BLOOD || tile === TILE.WEB) {
                drawTile(x, y, tile);
            } else {
                // 家具の下にも床を描画
                drawFloorFirst(x * TILE_SIZE, y * TILE_SIZE);
            }
        }
    }
    
    // パス2: 家具を描画（大きい家具が正しく表示される）
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            const tile = map[y][x];
            // 家具タイルのみ描画（BED〜LOCKER_FAKEまで、FURNITURE_BLOCKは除く）
            if (tile >= TILE.BED && tile <= TILE.LOCKER_FAKE && tile !== TILE.FURNITURE_BLOCK) {
                drawTile(x, y, tile);
            }
        }
    }
    
    // プレイヤー描画（隠れている時は描画しない）
    if (!gameState.isHiding) {
        drawPlayer();
    }
    
    // 鬼が同じ部屋にいて、視界範囲内なら描画
    if (oni.room === gameState.currentRoom) {
        const dx = (oni.x - player.x) * TILE_SIZE;
        const dy = (oni.y - player.y) * TILE_SIZE;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const visionRadius = TILE_SIZE * 2.5;
        
        if (distance < visionRadius) {
            drawOni();
        }
    }
    
    // 鬼2が同じ部屋にいて、視界範囲内なら描画
    if (oni2.room === gameState.currentRoom) {
        const dx2 = (oni2.x - player.x) * TILE_SIZE;
        const dy2 = (oni2.y - player.y) * TILE_SIZE;
        const distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        const visionRadius2 = TILE_SIZE * 2.5;
        
        if (distance2 < visionRadius2) {
            drawOni2();
        }
    }
    
    // 視界制限（プレイヤー周囲以外を暗く）
    drawVisionOverlay();
    
    // UI更新
    updateUI();
}

// 視界制限オーバーレイ
function drawVisionOverlay() {
    const playerCenterX = (player.x + player.size / 2) * TILE_SIZE;
    const playerCenterY = (player.y + player.size / 2) * TILE_SIZE;
    const visionRadius = TILE_SIZE * 2; // 2タイル分の視界（狭め）
    
    ctx.save();
    
    // 円形グラデーションで暗闘を作成
    const gradient = ctx.createRadialGradient(
        playerCenterX, playerCenterY, visionRadius * 0.6,  // 内側（明るい範囲を広く）
        playerCenterX, playerCenterY, visionRadius * 1.5   // 外側
    );
    
    gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');       // 中心は完全に透明
    gradient.addColorStop(0.4, 'rgba(0, 0, 0, 0)');    // 内側も透明を維持
    gradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.5)');  // 中間から暗くなり始める
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.9)');    // 外側は暗い
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    ctx.restore();
}

// タイル描画
function drawTile(x, y, tile) {
    const px = x * TILE_SIZE;
    const py = y * TILE_SIZE;
    
    switch (tile) {
        case TILE.FLOOR:
            // 床画像を描画
            if (images.floor.complete) {
                ctx.drawImage(images.floor, px, py, TILE_SIZE, TILE_SIZE);
            } else {
                ctx.fillStyle = '#2a2a2a';
                ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
                ctx.strokeStyle = '#333';
                ctx.strokeRect(px, py, TILE_SIZE, TILE_SIZE);
            }
            break;
            
        case TILE.WALL:
            ctx.fillStyle = '#1a1a2a';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            // 壁のテクスチャ
            ctx.fillStyle = '#252535';
            ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
            break;
            
        case TILE.DOOR:
            // 開いたドア（通れる）
            drawFloorFirst(px, py);
            if (images.doorOpen.complete && images.doorOpen.src) {
                ctx.drawImage(images.doorOpen, px, py, TILE_SIZE, TILE_SIZE);
            } else {
                // フォールバック
                ctx.fillStyle = '#3a2a1a';
                ctx.fillRect(px, py, TILE_SIZE, 4);
                ctx.fillRect(px, py + TILE_SIZE - 4, TILE_SIZE, 4);
                ctx.fillRect(px, py, 4, TILE_SIZE);
                ctx.fillRect(px + TILE_SIZE - 4, py, 4, TILE_SIZE);
                ctx.fillStyle = 'rgba(0, 255, 0, 0.3)';
                ctx.fillRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
            }
            break;
            
        case TILE.DOOR_CLOSED:
            // 閉じたドア（通れない）
            ctx.fillStyle = '#1a1a2a';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            if (images.doorClose.complete && images.doorClose.src) {
                ctx.drawImage(images.doorClose, px, py, TILE_SIZE, TILE_SIZE);
            } else {
                // フォールバック - 木のドア
                ctx.fillStyle = '#5a3a20';
                ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
                ctx.fillStyle = '#4a2a15';
                ctx.fillRect(px + 6, py + 4, TILE_SIZE - 12, 3);
                ctx.fillRect(px + 6, py + 14, TILE_SIZE - 12, 3);
                ctx.fillRect(px + 6, py + 24, TILE_SIZE - 12, 3);
                ctx.fillStyle = '#ffd700';
                ctx.beginPath();
                ctx.arc(px + TILE_SIZE - 10, py + TILE_SIZE / 2, 5, 0, Math.PI * 2);
                ctx.fill();
            }
            break;
            
        case TILE.STAIRS_DOWN:
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = '#444';
            for (let i = 0; i < 4; i++) {
                ctx.fillRect(px + 5, py + 5 + i * 8, TILE_SIZE - 10, 6);
            }
            ctx.fillStyle = '#66ff66';
            ctx.font = '12px sans-serif';
            ctx.fillText('▼1F', px + 5, py + TILE_SIZE - 5);
            break;
            
        case TILE.STAIRS_UP:
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = '#444';
            for (let i = 0; i < 4; i++) {
                ctx.fillRect(px + 5, py + 5 + i * 8, TILE_SIZE - 10, 6);
            }
            ctx.fillStyle = '#66ff66';
            ctx.font = '12px sans-serif';
            ctx.fillText('▲2F', px + 5, py + TILE_SIZE - 5);
            break;
            
        case TILE.KEY:
            drawFloorFirst(px, py);
            // 鍵画像を描画
            if (images.key.complete && images.key.src) {
                ctx.drawImage(images.key, px, py, TILE_SIZE, TILE_SIZE);
            } else {
                // フォールバック
                ctx.fillStyle = '#ffcc00';
                ctx.font = '28px sans-serif';
                ctx.fillText('🔑', px + 6, py + 30);
            }
            break;
            
        case TILE.EXIT:
            drawFloorFirst(px, py);
            if (images.doorGoal.complete && images.doorGoal.src) {
                ctx.drawImage(images.doorGoal, px, py, TILE_SIZE, TILE_SIZE);
                // 鍵を持っている場合のみ光らせる
                if (gameState.hasKey) {
                    ctx.fillStyle = 'rgba(255, 215, 0, 0.4)';
                    ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
                }
            } else {
                // フォールバック
                ctx.fillStyle = gameState.hasKey ? '#004400' : '#440000';
                ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
                ctx.fillStyle = gameState.hasKey ? '#00ff00' : '#ff0000';
                ctx.font = '14px sans-serif';
                ctx.fillText('EXIT', px + 4, py + 25);
            }
            break;
            
        // ===== 家具 =====
        case TILE.BED:
            drawFloorFirst(px, py);
            // 2x2タイルで描画
            if (images.bed.complete && images.bed.src) {
                ctx.drawImage(images.bed, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                ctx.fillStyle = '#5a3a20';
                ctx.fillRect(px, py, TILE_SIZE * 2 - 4, TILE_SIZE * 2 - 4);
                ctx.fillStyle = '#ddd';
                ctx.fillRect(px + 4, py + 4, TILE_SIZE * 2 - 12, TILE_SIZE * 2 - 16);
            }
            break;
            
        case TILE.FURNITURE_BLOCK:
            // 床のみ描画（家具の占有部分）
            drawFloorFirst(px, py);
            break;
            
        case TILE.DESK:
            drawFloorFirst(px, py);
            // デスク（茶色）
            ctx.fillStyle = '#6a4a30';
            ctx.fillRect(px + 2, py + 8, TILE_SIZE - 4, TILE_SIZE - 12);
            ctx.fillStyle = '#5a3a20';
            ctx.fillRect(px + 4, py + TILE_SIZE - 8, 4, 6);
            ctx.fillRect(px + TILE_SIZE - 8, py + TILE_SIZE - 8, 4, 6);
            break;
            
        case TILE.BOOKSHELF:
            drawFloorFirst(px, py);
            // 本棚（茶色 + カラフルな本）
            ctx.fillStyle = '#4a3020';
            ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
            // 本
            const bookColors = ['#c44', '#4a4', '#44c', '#ca4', '#4cc'];
            for (let i = 0; i < 5; i++) {
                ctx.fillStyle = bookColors[i];
                ctx.fillRect(px + 5 + i * 6, py + 6, 5, TILE_SIZE - 12);
            }
            break;
            
        case TILE.CLOSET:
            drawFloorFirst(px, py);
            // クローゼット（大きい茶色の箱）
            ctx.fillStyle = '#5a4030';
            ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
            ctx.strokeStyle = '#3a2010';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(px + TILE_SIZE / 2, py + 4);
            ctx.lineTo(px + TILE_SIZE / 2, py + TILE_SIZE - 4);
            ctx.stroke();
            // 取っ手
            ctx.fillStyle = '#aa8855';
            ctx.fillRect(px + TILE_SIZE / 2 - 6, py + TILE_SIZE / 2, 4, 4);
            ctx.fillRect(px + TILE_SIZE / 2 + 2, py + TILE_SIZE / 2, 4, 4);
            break;
            
        case TILE.SOFA:
            drawFloorFirst(px, py);
            // 3x2タイルで描画（縦を大きく）
            if (images.sofa.complete && images.sofa.src) {
                ctx.drawImage(images.sofa, px, py, TILE_SIZE * 3, TILE_SIZE * 2);
            } else {
                ctx.fillStyle = '#8b4513';
                ctx.fillRect(px + 2, py + 4, TILE_SIZE * 3 - 4, TILE_SIZE * 2 - 8);
                ctx.fillStyle = '#a0522d';
                ctx.fillRect(px + 4, py + 6, TILE_SIZE * 3 - 8, TILE_SIZE * 2 - 14);
            }
            break;
            
        case TILE.TABLE:
            drawFloorFirst(px, py);
            // 2x2タイルで描画
            if (images.table.complete && images.table.src) {
                ctx.drawImage(images.table, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                ctx.fillStyle = '#6b4423';
                ctx.fillRect(px + 4, py + 4, TILE_SIZE * 2 - 8, TILE_SIZE * 2 - 8);
                ctx.fillStyle = '#5a3a1a';
                ctx.fillRect(px + 8, py + 8, TILE_SIZE * 2 - 16, TILE_SIZE * 2 - 16);
            }
            break;
            
        case TILE.BATHTUB:
            drawFloorFirst(px, py);
            // 3x2タイルで描画
            if (images.bathtub.complete && images.bathtub.src) {
                ctx.drawImage(images.bathtub, px, py, TILE_SIZE * 3, TILE_SIZE * 2);
            } else {
                ctx.fillStyle = '#eee';
                ctx.fillRect(px + 2, py + 2, TILE_SIZE * 3 - 4, TILE_SIZE * 2 - 4);
                ctx.fillStyle = '#aaddff';
                ctx.fillRect(px + 6, py + 6, TILE_SIZE * 3 - 12, TILE_SIZE * 2 - 12);
            }
            break;
            
        case TILE.TOILET:
            drawFloorFirst(px, py);
            // トイレ
            ctx.fillStyle = '#fff';
            ctx.fillRect(px + 8, py + 4, TILE_SIZE - 16, TILE_SIZE - 8);
            ctx.fillStyle = '#ddd';
            ctx.beginPath();
            ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2 + 4, 10, 0, Math.PI * 2);
            ctx.fill();
            break;
            
        case TILE.KITCHEN_COUNTER:
            drawFloorFirst(px, py);
            // キッチンカウンター（グレー天板）
            ctx.fillStyle = '#4a4a4a';
            ctx.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
            ctx.fillStyle = '#666';
            ctx.fillRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 12);
            // シンク
            ctx.fillStyle = '#888';
            ctx.fillRect(px + 10, py + 8, TILE_SIZE - 20, TILE_SIZE - 20);
            break;
            
        case TILE.FRIDGE:
            drawFloorFirst(px, py);
            // 2x2タイルで描画（大きい冷蔵庫）
            if (images.fridge.complete && images.fridge.src) {
                ctx.drawImage(images.fridge, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                ctx.fillStyle = '#eee';
                ctx.fillRect(px + 4, py + 2, TILE_SIZE * 2 - 8, TILE_SIZE * 2 - 4);
                ctx.strokeStyle = '#999';
                ctx.lineWidth = 1;
                ctx.strokeRect(px + 4, py + 2, TILE_SIZE * 2 - 8, TILE_SIZE * 2 - 4);
                ctx.fillStyle = '#666';
                ctx.fillRect(px + TILE_SIZE * 2 - 12, py + TILE_SIZE - 8, 4, 16);
            }
            break;
            
        case TILE.BOX:
            drawFloorFirst(px, py);
            // 段ボール箱
            ctx.fillStyle = '#c9a86c';
            ctx.fillRect(px + 4, py + 6, TILE_SIZE - 8, TILE_SIZE - 10);
            ctx.strokeStyle = '#8b7355';
            ctx.lineWidth = 2;
            ctx.strokeRect(px + 4, py + 6, TILE_SIZE - 8, TILE_SIZE - 10);
            // テープ
            ctx.fillStyle = '#c9a86c';
            ctx.fillRect(px + TILE_SIZE / 2 - 2, py + 6, 4, TILE_SIZE - 10);
            break;
            
        case TILE.SHELF:
            // 2x2タイルで描画（大きい本棚）
            if (images.shelf.complete && images.shelf.src) {
                ctx.drawImage(images.shelf, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                ctx.fillStyle = '#5a4a3a';
                ctx.fillRect(px + 2, py + 2, TILE_SIZE * 2 - 4, TILE_SIZE * 2 - 4);
                ctx.fillStyle = '#6a5a4a';
                ctx.fillRect(px + 4, py + 10, TILE_SIZE * 2 - 8, 3);
                ctx.fillRect(px + 4, py + 30, TILE_SIZE * 2 - 8, 3);
                ctx.fillRect(px + 4, py + 50, TILE_SIZE * 2 - 8, 3);
                ctx.fillRect(px + 4, py + 70, TILE_SIZE * 2 - 8, 3);
            }
            break;
            
        case TILE.SHOES:
            drawFloorFirst(px, py);
            // 靴箱
            ctx.fillStyle = '#4a3a2a';
            ctx.fillRect(px + 2, py + 8, TILE_SIZE - 4, TILE_SIZE - 12);
            // 靴
            ctx.fillStyle = '#222';
            ctx.fillRect(px + 6, py + 14, 8, 6);
            ctx.fillRect(px + 20, py + 14, 8, 6);
            break;
            
        case TILE.PLANT:
            drawFloorFirst(px, py);
            // 観葉植物（2x2サイズ）
            if (images.plant.complete && images.plant.src) {
                ctx.drawImage(images.plant, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                // フォールバック
                ctx.fillStyle = '#6b4423';
                ctx.fillRect(px + 20, py + 50, 40, 30);
                ctx.fillStyle = '#228b22';
                ctx.beginPath();
                ctx.arc(px + TILE_SIZE, py + 30, 25, 0, Math.PI * 2);
                ctx.fill();
            }
            break;
            
        case TILE.LOCKER:
            drawFloorFirst(px, py);
            // プレイヤーがこのロッカーに隠れているかチェック
            const isHidingHere = gameState.isHiding && 
                gameState.hideLockerPos && 
                gameState.hideLockerPos.x === x && 
                gameState.hideLockerPos.y === y;
            
            // 2x2サイズで描画
            // 隠れている最初の1秒はhide、それ以降 or 開けられたらnohide
            const showHideImage = isHidingHere && !gameState.lockerFullyClosed && !gameState.lockerOpened;
            
            if (showHideImage && images.lockerHide.complete) {
                // 隠れている最初の1秒（hide画像）
                ctx.drawImage(images.lockerHide, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else if (images.lockerNoHide.complete) {
                // 通常時 or 1秒経過後 or 開けられた時（nohide画像）
                ctx.drawImage(images.lockerNoHide, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                // フォールバック（2x2）
                ctx.fillStyle = '#555';
                ctx.fillRect(px + 4, py + 4, TILE_SIZE * 2 - 8, TILE_SIZE * 2 - 8);
                ctx.fillStyle = '#777';
                ctx.fillRect(px + 8, py + 8, TILE_SIZE * 2 - 16, TILE_SIZE * 2 - 16);
                ctx.fillStyle = '#333';
                ctx.fillRect(px + TILE_SIZE - 4, py + TILE_SIZE - 4, 8, 8);
            }
            break;
            
        case TILE.LOCKER_FAKE:
            drawFloorFirst(px, py);
            // 2x2サイズで描画（見た目は同じだけど入れない）
            if (images.lockerNoHide.complete) {
                ctx.drawImage(images.lockerNoHide, px, py, TILE_SIZE * 2, TILE_SIZE * 2);
            } else {
                // フォールバック（2x2）
                ctx.fillStyle = '#555';
                ctx.fillRect(px + 4, py + 4, TILE_SIZE * 2 - 8, TILE_SIZE * 2 - 8);
                ctx.fillStyle = '#777';
                ctx.fillRect(px + 8, py + 8, TILE_SIZE * 2 - 16, TILE_SIZE * 2 - 16);
                ctx.fillStyle = '#333';
                ctx.fillRect(px + TILE_SIZE - 4, py + TILE_SIZE - 4, 8, 8);
            }
            break;
            
        case TILE.BLOOD:
            // 血のタイル（床の上に血）
            drawFloorFirst(px, py);
            if (images.blood.complete) {
                ctx.drawImage(images.blood, px, py, TILE_SIZE, TILE_SIZE);
            } else {
                ctx.fillStyle = '#8b0000';
                ctx.beginPath();
                ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2, 10, 0, Math.PI * 2);
                ctx.fill();
            }
            break;
            
        case TILE.WEB:
            // 蜘蛛の巣タイル（床の上に蜘蛛の巣）
            drawFloorFirst(px, py);
            if (images.web.complete) {
                ctx.drawImage(images.web, px, py, TILE_SIZE, TILE_SIZE);
            } else {
                ctx.strokeStyle = '#ccc';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(px, py);
                ctx.lineTo(px + TILE_SIZE, py + TILE_SIZE);
                ctx.moveTo(px + TILE_SIZE, py);
                ctx.lineTo(px, py + TILE_SIZE);
                ctx.stroke();
            }
            break;
    }
}

// 床を先に描画（家具の下地）
function drawFloorFirst(px, py) {
    if (images.floor.complete) {
        ctx.drawImage(images.floor, px, py, TILE_SIZE, TILE_SIZE);
    } else {
        ctx.fillStyle = '#2a2a2a';
        ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
    }
}

// プレイヤー描画
function drawPlayer() {
    const px = player.x * TILE_SIZE;
    const py = player.y * TILE_SIZE;
    const size = TILE_SIZE * 1.2; // 少し大きめに表示
    const offset = (TILE_SIZE - size) / 2;
    
    if (images.player.complete) {
        // 画像を描画（中央揃え）
        ctx.drawImage(images.player, px + offset, py + offset - 8, size, size);
    } else {
        // フォールバック：図形で描画
        ctx.fillStyle = '#4488ff';
        ctx.beginPath();
        ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2, size / 3, 0, Math.PI * 2);
        ctx.fill();
        
        // 顔
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(px + TILE_SIZE / 2 - 5, py + TILE_SIZE / 2 - 3, 3, 0, Math.PI * 2);
        ctx.arc(px + TILE_SIZE / 2 + 5, py + TILE_SIZE / 2 - 3, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 鬼描画
function drawOni() {
    const px = oni.x * TILE_SIZE;
    const py = oni.y * TILE_SIZE;
    const size = TILE_SIZE * 2.2; // 鬼は大きめに表示（迫力）
    const offsetX = (TILE_SIZE - size) / 2;
    const offsetY = (TILE_SIZE - size) / 2 - 10;
    
    if (images.oni.complete) {
        // 画像を描画
        ctx.drawImage(images.oni, px + offsetX, py + offsetY, size, size);
    } else {
        // フォールバック：図形で描画
        ctx.fillStyle = '#3355aa';
        ctx.beginPath();
        ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2, TILE_SIZE / 2, 0, Math.PI * 2);
        ctx.fill();
        
        // 目
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(px + TILE_SIZE / 2 - 6, py + TILE_SIZE / 2, 4, 0, Math.PI * 2);
        ctx.arc(px + TILE_SIZE / 2 + 6, py + TILE_SIZE / 2, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

// 鬼2描画
function drawOni2() {
    const px = oni2.x * TILE_SIZE;
    const py = oni2.y * TILE_SIZE;
    const size = TILE_SIZE * 2.2;
    const offsetX = (TILE_SIZE - size) / 2;
    const offsetY = (TILE_SIZE - size) / 2 - 10;
    
    if (images.oni.complete) {
        ctx.drawImage(images.oni, px + offsetX, py + offsetY, size, size);
    } else {
        ctx.fillStyle = '#3355aa';
        ctx.beginPath();
        ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2, TILE_SIZE / 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(px + TILE_SIZE / 2 - 6, py + TILE_SIZE / 2, 4, 0, Math.PI * 2);
        ctx.arc(px + TILE_SIZE / 2 + 6, py + TILE_SIZE / 2, 4, 0, Math.PI * 2);
        ctx.fill();
    }
}

// UI更新
function updateUI() {
    const currentRoom = rooms[gameState.currentRoom];
    document.getElementById('floor-indicator').textContent = currentRoom.floor + 'F';
    document.getElementById('room-name').textContent = currentRoom.name;
    document.getElementById('key-status').textContent = gameState.hasKey ? 'KEY: Got it!' : 'KEY: Not yet';
    document.getElementById('key-status').style.color = gameState.hasKey ? '#00ff00' : '#ffcc00';
}

// プレイヤー移動
function movePlayer() {
    if (gameState.gameOver || gameState.gameClear) return;
    
    // 吹き出し表示中は移動できない
    if (gameState.isDialogue) return;
    
    // 隠れている時は移動できない
    if (gameState.isHiding) return;
    
    let newX = player.x;
    let newY = player.y;
    
    if (keys.up) newY -= player.speed;
    if (keys.down) newY += player.speed;
    if (keys.left) newX -= player.speed;
    if (keys.right) newX += player.speed;
    
    // 衝突判定
    if (canMoveTo(newX, newY)) {
        player.x = newX;
        player.y = newY;
    } else if (canMoveTo(newX, player.y)) {
        player.x = newX;
    } else if (canMoveTo(player.x, newY)) {
        player.y = newY;
    }
    
    // 特殊タイルの処理
    checkSpecialTiles();
}

// 移動可能判定
function canMoveTo(x, y) {
    const map = rooms[gameState.currentRoom].map;
    
    // プレイヤーの四隅をチェック
    const margin = 0.2;
    const corners = [
        { x: x + margin, y: y + margin },
        { x: x + player.size - margin, y: y + margin },
        { x: x + margin, y: y + player.size - margin },
        { x: x + player.size - margin, y: y + player.size - margin }
    ];
    
    for (const corner of corners) {
        const tileX = Math.floor(corner.x);
        const tileY = Math.floor(corner.y);
        
        if (tileX < 0 || tileX >= COLS || tileY < 0 || tileY >= ROWS) {
            return false;
        }
        
        const tile = map[tileY][tileX];
        // 壁、閉じたドア、家具は通れない
        if (tile === TILE.WALL || tile === TILE.DOOR_CLOSED ||
            tile === TILE.BED || tile === TILE.DESK || tile === TILE.BOOKSHELF ||
            tile === TILE.CLOSET || tile === TILE.SOFA || tile === TILE.TABLE ||
            tile === TILE.BATHTUB || tile === TILE.TOILET || tile === TILE.KITCHEN_COUNTER ||
            tile === TILE.FRIDGE || tile === TILE.BOX || tile === TILE.SHELF ||
            tile === TILE.SHOES || tile === TILE.PLANT || tile === TILE.FURNITURE_BLOCK) {
            return false;
        }
    }
    
    return true;
}

// 特殊タイル判定
function checkSpecialTiles() {
    const map = rooms[gameState.currentRoom].map;
    const tileX = Math.floor(player.x + player.size / 2);
    const tileY = Math.floor(player.y + player.size / 2);
    
    if (tileX < 0 || tileX >= COLS || tileY < 0 || tileY >= ROWS) return;
    
    const tile = map[tileY][tileX];
    
    // 鍵取得
    if (tile === TILE.KEY) {
        gameState.hasKey = true;
        map[tileY][tileX] = TILE.FLOOR;
        showMessage('Got the KEY! Go to the entrance!');
        playSound('key');
    }
    
    // 階段
    if (tile === TILE.STAIRS_DOWN) {
        changeRoom('hallway1f', 15, 9);
    } else if (tile === TILE.STAIRS_UP) {
        changeRoom('hallway2f', 15, 9);
    }
    
    // 開いたドアを通過したら部屋移動
    if (tile === TILE.DOOR) {
        checkDoorTransition(tileX, tileY);
    }
    
    // 脱出口
    if (tile === TILE.EXIT) {
        if (gameState.hasKey) {
            gameClear();
        } else {
            showMessage('It is locked... I need to find the key.');
        }
    }
}

// 部屋移動
function changeRoom(roomId, newX, newY) {
    gameState.currentRoom = roomId;
    player.x = newX;
    player.y = newY;
    showMessage('Moved to ' + rooms[roomId].name);
}

// ドア操作
function interactWithDoor() {
    const map = rooms[gameState.currentRoom].map;
    
    // 隠れている場合は出る
    if (gameState.isHiding) {
        gameState.isHiding = false;
        gameState.hideLockerPos = null;
        gameState.lockerClosed = false;
        gameState.lockerFullyClosed = false;
        gameState.lockerOpened = false;
        gameState.hideStartTime = null;
        // 鬼の接近モードをリセット
        gameState.oniApproachingLocker = false;
        gameState.oniReachedLocker = false;
        showMessage('Got out of the locker');
        playSound('door');
        return;
    }
    
    // プレイヤー周囲のタイルをチェック
    const checkPositions = [
        { x: Math.floor(player.x + player.size / 2), y: Math.floor(player.y - 0.5) }, // 上
        { x: Math.floor(player.x + player.size / 2), y: Math.floor(player.y + player.size + 0.3) }, // 下
        { x: Math.floor(player.x - 0.5), y: Math.floor(player.y + player.size / 2) }, // 左
        { x: Math.floor(player.x + player.size + 0.3), y: Math.floor(player.y + player.size / 2) } // 右
    ];
    
    for (const pos of checkPositions) {
        if (pos.x < 0 || pos.x >= COLS || pos.y < 0 || pos.y >= ROWS) continue;
        
        const tile = map[pos.y][pos.x];
        
        if (tile === TILE.DOOR_CLOSED) {
            // ドアを開ける（開けるだけで、移動はしない）
            map[pos.y][pos.x] = TILE.DOOR;
            showMessage('Opened the door - Go inside!');
            playSound('door');
            return;
        } else if (tile === TILE.DOOR) {
            // ドアを閉める
            map[pos.y][pos.x] = TILE.DOOR_CLOSED;
            showMessage('Closed the door');
            playSound('door');
            return;
        } else if (tile === TILE.LOCKER_FAKE) {
            // フェイクロッカー（入れない）
            showMessage('This locker is broken...');
            return;
        } else if (tile === TILE.LOCKER) {
            // ロッカーに隠れる
            gameState.isHiding = true;
            gameState.hideLockerPos = { x: pos.x, y: pos.y };
            gameState.lockerClosed = true; // すぐにhide画像に
            gameState.lockerFullyClosed = false;
            gameState.lockerOpened = false;
            gameState.hideStartTime = Date.now();
            showMessage('Hiding in the locker!');
            playSound('door');
            
            // 鬼をロッカーの近くまで移動させる（同じ部屋なら）
            if (oni.room === gameState.currentRoom) {
                // 鬼がロッカーに向かって移動するモードを開始
                gameState.oniApproachingLocker = true;
                gameState.lockerTargetX = pos.x;
                gameState.lockerTargetY = pos.y;
            }
            return;
        }
    }
}

// ドアからの部屋移動判定
function checkDoorTransition(doorX, doorY) {
    const currentRoom = gameState.currentRoom;
    
    // 2階廊下からの移動（L字型廊下）
    if (currentRoom === 'hallway2f') {
        if (doorY === 4) {
            // 各部屋のドア位置の手前にスポーン
            if (doorX === 3) changeRoom('bedroom1', 7, 10);
            else if (doorX === 7) changeRoom('bedroom2', 7, 10);
            else if (doorX === 11) changeRoom('study', 7, 10);
        } else if (doorY === 2 && doorX === 15) {
            changeRoom('storage', 7, 10);
        } else if (doorY === 8 && doorX === 3) {
            changeRoom('bathroom', 6, 3);
        } else if (doorY === 6 && doorX === 18) {
            changeRoom('guestroom', 3, 6);
        }
    }
    // 各部屋から廊下への移動
    else if (['bedroom1', 'bedroom2', 'study'].includes(currentRoom)) {
        if (doorY >= 9) {
            const doorPositions = { 'bedroom1': 3, 'bedroom2': 7, 'study': 11 };
            changeRoom('hallway2f', doorPositions[currentRoom], 5);
        }
    }
    else if (currentRoom === 'storage') {
        if (doorY >= 9) {
            changeRoom('hallway2f', 15, 3);
        }
    }
    else if (currentRoom === 'guestroom') {
        changeRoom('hallway2f', 17, 6);
    }
    // バスルームから
    else if (currentRoom === 'bathroom') {
        changeRoom('hallway2f', 3, 7);
    }
    // 1階廊下からの移動（L字型廊下）
    else if (currentRoom === 'hallway1f') {
        if (doorY === 4) {
            // リビング・台所のドア位置の手前にスポーン
            if (doorX === 5) changeRoom('living', 8, 10);
            else if (doorX === 10) changeRoom('kitchen', 7, 10);
        } else if (doorX === 1 && doorY === 6) {
            // 玄関のドアの手前にスポーン
            changeRoom('entrance', 8, 9);
        } else if (doorY === 6 && doorX === 18) {
            changeRoom('dining', 3, 6);
        }
    }
    // リビングから
    else if (currentRoom === 'living') {
        changeRoom('hallway1f', 5, 5);
    }
    // 台所から
    else if (currentRoom === 'kitchen') {
        changeRoom('hallway1f', 10, 5);
    }
    // ダイニングから
    else if (currentRoom === 'dining') {
        changeRoom('hallway1f', 17, 6);
    }
    // 玄関から
    else if (currentRoom === 'entrance') {
        changeRoom('hallway1f', 2, 6);
    }
}

// 鬼のAI
function moveOni() {
    if (gameState.gameOver || gameState.gameClear) return;
    
    const now = Date.now();
    if (now - oni.lastMoveTime < 100) return;
    oni.lastMoveTime = now;
    
    // ロッカーに接近中
    if (gameState.oniApproachingLocker && !gameState.oniReachedLocker) {
        moveOniToLocker();
        return;
    }
    
    // 物置に戻っている最中
    if (oni.returningToStorage) {
        moveOniToStorage();
        return;
    }
    
    // 同じフロアにいる場合のみ処理（階段は行き来しない）
    const currentRoom = rooms[gameState.currentRoom];
    const oniRoom = rooms[oni.room];
    
    if (currentRoom.floor !== oniRoom.floor) {
        // 別フロアなら何もしない（階段は使わない）
        return;
    }
    
    // プレイヤーとの距離を計算（8タイル = BGM切り替え範囲）
    const chaseRange = 8; // タイル単位
    let distance = Infinity;
    
    if (oni.room === gameState.currentRoom) {
        // 同じ部屋にいる場合
        const dx = (oni.x - player.x) * TILE_SIZE;
        const dy = (oni.y - player.y) * TILE_SIZE;
        distance = Math.sqrt(dx * dx + dy * dy) / TILE_SIZE;
    } else {
        // 別の部屋にいる場合、距離は遠いとみなす
        distance = 999;
    }
    
    // 8タイル以内なら自動追尾
    if (distance < chaseRange) {
        if (oni.room === gameState.currentRoom) {
            chasePlayer();
        } else {
            // 別の部屋から追尾するために部屋間を移動
            moveOniTowardsPlayer();
        }
    } else {
        // 8タイルより遠い場合は自由に歩き回る
        moveOniRandomly();
    }
    
    // 衝突判定
    checkOniCollision();
}

// 鬼がロッカーに向かって移動
function moveOniToLocker() {
    const targetX = gameState.lockerTargetX;
    const targetY = gameState.lockerTargetY;
    
    const dx = targetX - oni.x;
    const dy = targetY - oni.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    // ロッカーに到達（1.5タイル以内）
    if (dist < 1.5) {
        gameState.oniReachedLocker = true;
        
        // 到達後、少し待ってから判定
        setTimeout(() => {
            if (!gameState.isHiding) return; // 既にロッカーから出ていたら何もしない
            
            if (Math.random() < 0.5) {
                // 1/2の確率で見失う
                showMessage('It lost you...');
                oni.returningToStorage = true;
                gameState.oniApproachingLocker = false;
                gameState.oniReachedLocker = false;
            } else {
                // 1/2の確率でロッカーを開ける
                showMessage('It opened the locker!');
                // hide画像を表示（開けられる瞬間）
                gameState.lockerClosed = true;
                gameState.lockerFullyClosed = false;
                gameState.lockerOpened = false;
                
                setTimeout(() => {
                    // プレイヤーは出さずにゲームオーバー
                    gameOver();
                }, 1000);
            }
        }, 1000);
        return;
    }
    
    // ロッカーに向かって移動
    oni.x += (dx / dist) * oni.speed;
    oni.y += (dy / dist) * oni.speed;
}

// プレイヤーを直接追跡
function chasePlayer() {
    // ロッカーに隠れている場合は追跡しない
    if (gameState.isHiding) {
        return;
    }
    
    const dx = player.x - oni.x;
    const dy = player.y - oni.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist > 0.1) {
        const map = rooms[oni.room].map;
        let newX = oni.x + (dx / dist) * oni.speed;
        let newY = oni.y + (dy / dist) * oni.speed;
        
        // 簡易的な衝突判定
        const tileX = Math.floor(newX + 0.5);
        const tileY = Math.floor(newY + 0.5);
        
        if (tileX >= 0 && tileX < COLS && tileY >= 0 && tileY < ROWS) {
            const tile = map[tileY][tileX];
            if (tile !== TILE.WALL && tile !== TILE.DOOR_CLOSED) {
                oni.x = newX;
                oni.y = newY;
            } else {
                // 壁にぶつかったら別方向を試す
                if (Math.abs(dx) > Math.abs(dy)) {
                    oni.x += (dx > 0 ? oni.speed : -oni.speed);
                } else {
                    oni.y += (dy > 0 ? oni.speed : -oni.speed);
                }
            }
        }
    }
}

// 鬼が自由に歩き回る
function moveOniRandomly() {
    const map = rooms[oni.room].map;
    
    // ランダムに移動（壁や家具を避ける）
    const directions = [
        { dx: 0, dy: -oni.speed },  // 上
        { dx: 0, dy: oni.speed },   // 下
        { dx: -oni.speed, dy: 0 },  // 左
        { dx: oni.speed, dy: 0 }    // 右
    ];
    
    // ランダムに方向を選ぶ（時々変更）
    if (!oni.randomDirection || Math.random() < 0.05) {
        oni.randomDirection = directions[Math.floor(Math.random() * directions.length)];
    }
    
    let newX = oni.x + oni.randomDirection.dx;
    let newY = oni.y + oni.randomDirection.dy;
    
    // 衝突判定
    const tileX = Math.floor(newX + 0.5);
    const tileY = Math.floor(newY + 0.5);
    
    if (tileX >= 0 && tileX < COLS && tileY >= 0 && tileY < ROWS) {
        const tile = map[tileY][tileX];
        if (tile !== TILE.WALL && tile !== TILE.DOOR_CLOSED) {
            oni.x = newX;
            oni.y = newY;
        } else {
            // 壁にぶつかったら方向を変える
            oni.randomDirection = directions[Math.floor(Math.random() * directions.length)];
        }
    }
    
    // 時々ドアを通って別の部屋に移動
    if (Math.random() < 0.02) {
        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                if (map[y][x] === TILE.DOOR || map[y][x] === TILE.DOOR_CLOSED) {
                    const dx = x - oni.x;
                    const dy = y - oni.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 2) {
                        // ドアに近いなら通過
                        if (map[y][x] === TILE.DOOR_CLOSED) {
                            map[y][x] = TILE.DOOR;
                        }
                        moveOniThroughDoor(x, y);
                        return;
                    }
                }
            }
        }
    }
}

// 部屋間移動（追尾時）
function moveOniTowardsPlayer() {
    // 簡略化: ランダムにドアから出入り
    const map = rooms[oni.room].map;
    
    // ドアを探す（開いたドアも閉じたドアも含む）
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y][x] === TILE.DOOR || map[y][x] === TILE.DOOR_CLOSED) {
                // ドアに向かって移動
                const dx = x - oni.x;
                const dy = y - oni.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 1) {
                    // ドアに到達したら部屋移動（閉じたドアは開ける）
                    if (map[y][x] === TILE.DOOR_CLOSED) {
                        map[y][x] = TILE.DOOR;
                    }
                    moveOniThroughDoor(x, y);
                    return;
                }
                
                oni.x += (dx / dist) * oni.speed;
                oni.y += (dy / dist) * oni.speed;
                return;
            }
        }
    }
}

// 鬼がドアを通過
function moveOniThroughDoor(doorX, doorY) {
    const oniRoom = oni.room;
    
    // 2階の部屋から廊下へ（ドアの位置にスポーン）
    if (['bedroom1', 'bedroom2', 'study', 'storage', 'bathroom', 'guestroom'].includes(oniRoom)) {
        oni.room = 'hallway2f';
        if (oniRoom === 'bedroom1') { oni.x = 3; oni.y = 5; }
        else if (oniRoom === 'bedroom2') { oni.x = 7; oni.y = 5; }
        else if (oniRoom === 'study') { oni.x = 11; oni.y = 5; }
        else if (oniRoom === 'storage') { oni.x = 15; oni.y = 3; }
        else if (oniRoom === 'bathroom') { oni.x = 3; oni.y = 7; }
        else if (oniRoom === 'guestroom') { oni.x = 17; oni.y = 6; }
    }
    // 2階廊下から部屋へ
    else if (oniRoom === 'hallway2f') {
        // プレイヤーがいる部屋を目指す
        if (gameState.currentRoom === 'bedroom1') { oni.room = 'bedroom1'; oni.x = 7; oni.y = 10; }
        else if (gameState.currentRoom === 'bedroom2') { oni.room = 'bedroom2'; oni.x = 7; oni.y = 10; }
        else if (gameState.currentRoom === 'study') { oni.room = 'study'; oni.x = 7; oni.y = 10; }
        else if (gameState.currentRoom === 'storage') { oni.room = 'storage'; oni.x = 7; oni.y = 10; }
        else if (gameState.currentRoom === 'bathroom') { oni.room = 'bathroom'; oni.x = 6; oni.y = 3; }
        else if (gameState.currentRoom === 'guestroom') { oni.room = 'guestroom'; oni.x = 3; oni.y = 6; }
        else if (rooms[gameState.currentRoom].floor === 1) {
            // 1階へ（階段位置）
            oni.room = 'hallway1f';
            oni.x = 15;
            oni.y = 10;
        }
    }
    // 1階廊下から部屋へ
    else if (oniRoom === 'hallway1f') {
        if (gameState.currentRoom === 'living') { oni.room = 'living'; oni.x = 8; oni.y = 10; }
        else if (gameState.currentRoom === 'kitchen') { oni.room = 'kitchen'; oni.x = 7; oni.y = 10; }
        else if (gameState.currentRoom === 'entrance') { oni.room = 'entrance'; oni.x = 8; oni.y = 9; }
        else if (gameState.currentRoom === 'dining') { oni.room = 'dining'; oni.x = 3; oni.y = 6; }
        else if (rooms[gameState.currentRoom].floor === 2) {
            // 2階へ（階段位置）
            oni.room = 'hallway2f';
            oni.x = 15;
            oni.y = 10;
        }
    }
    // 1階の部屋から廊下へ
    else if (['living', 'kitchen', 'entrance', 'dining'].includes(oniRoom)) {
        oni.room = 'hallway1f';
        if (oniRoom === 'living') { oni.x = 5; oni.y = 5; }
        else if (oniRoom === 'kitchen') { oni.x = 10; oni.y = 5; }
        else if (oniRoom === 'entrance') { oni.x = 2; oni.y = 6; }
        else if (oniRoom === 'dining') { oni.x = 17; oni.y = 6; }
    }
}

// 物置に戻る
function moveOniToStorage() {
    // 物置に到着したら戻りモード解除
    if (oni.room === 'storage') {
        oni.returningToStorage = false;
        return;
    }
    
    const map = rooms[oni.room].map;
    const oniRoom = rooms[oni.room];
    
    // 2階の部屋にいる場合、ドアを探して廊下へ
    if (['bedroom1', 'bedroom2', 'study', 'bathroom', 'guestroom'].includes(oni.room)) {
        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                if (map[y][x] === TILE.DOOR || map[y][x] === TILE.DOOR_CLOSED) {
                    const dx = x - oni.x;
                    const dy = y - oni.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 1) {
                        // 廊下へ移動
                        const prevRoom = oni.room;
                        oni.room = 'hallway2f';
                        if (prevRoom === 'bedroom1') { oni.x = 3; oni.y = 5; }
                        else if (prevRoom === 'bedroom2') { oni.x = 7; oni.y = 5; }
                        else if (prevRoom === 'study') { oni.x = 11; oni.y = 5; }
                        else if (prevRoom === 'bathroom') { oni.x = 3; oni.y = 7; }
                        else if (prevRoom === 'guestroom') { oni.x = 17; oni.y = 6; }
                        return;
                    }
                    
                    oni.x += (dx / dist) * oni.speed;
                    oni.y += (dy / dist) * oni.speed;
                    return;
                }
            }
        }
    }
    // 2階廊下にいる場合、物置のドアへ
    else if (oni.room === 'hallway2f') {
        const targetX = 15; // 物置のドアのX座標
        const targetY = 2;  // 物置のドアのY座標
        
        const dx = targetX - oni.x;
        const dy = targetY - oni.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 1) {
            // 物置へ移動
            oni.room = 'storage';
            oni.x = 7;
            oni.y = 10;
            oni.returningToStorage = false;
            return;
        }
        
        oni.x += (dx / dist) * oni.speed;
        oni.y += (dy / dist) * oni.speed;
    }
    // 1階にいる場合、階段を目指す
    else if (oniRoom.floor === 1) {
        // まず廊下へ
        if (oni.room !== 'hallway1f') {
            for (let y = 0; y < ROWS; y++) {
                for (let x = 0; x < COLS; x++) {
                    if (map[y][x] === TILE.DOOR || map[y][x] === TILE.DOOR_CLOSED) {
                        const dx = x - oni.x;
                        const dy = y - oni.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        
                        if (dist < 1) {
                            const prevRoom = oni.room;
                            oni.room = 'hallway1f';
                            if (prevRoom === 'living') { oni.x = 5; oni.y = 5; }
                            else if (prevRoom === 'kitchen') { oni.x = 10; oni.y = 5; }
                            else if (prevRoom === 'entrance') { oni.x = 2; oni.y = 6; }
                            else if (prevRoom === 'dining') { oni.x = 17; oni.y = 6; }
                            return;
                        }
                        
                        oni.x += (dx / dist) * oni.speed;
                        oni.y += (dy / dist) * oni.speed;
                        return;
                    }
                }
            }
        } else {
            // 階段を目指す
            const stairsX = 15;
            const stairsY = 10;
            
            const dx = stairsX - oni.x;
            const dy = stairsY - oni.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 1) {
                // 2階へ
                oni.room = 'hallway2f';
                oni.x = 15;
                oni.y = 10;
                return;
            }
            
            oni.x += (dx / dist) * oni.speed;
            oni.y += (dy / dist) * oni.speed;
        }
    }
}

// 鬼2のAI（oni2用）
function moveOni2() {
    if (gameState.gameOver || gameState.gameClear) return;
    
    const now = Date.now();
    if (now - oni2.lastMoveTime < 100) return;
    oni2.lastMoveTime = now;
    
    // 同じフロアにいる場合のみ処理（階段は行き来しない）
    const currentRoom = rooms[gameState.currentRoom];
    const oni2Room = rooms[oni2.room];
    
    if (currentRoom.floor !== oni2Room.floor) {
        // 別フロアなら何もしない（階段は使わない）
        return;
    }
    
    // プレイヤーとの距離を計算（8タイル = BGM切り替え範囲）
    const chaseRange = 8; // タイル単位
    let distance = Infinity;
    
    if (oni2.room === gameState.currentRoom) {
        // 同じ部屋にいる場合
        const dx = (oni2.x - player.x) * TILE_SIZE;
        const dy = (oni2.y - player.y) * TILE_SIZE;
        distance = Math.sqrt(dx * dx + dy * dy) / TILE_SIZE;
    } else {
        // 別の部屋にいる場合、距離は遠いとみなす
        distance = 999;
    }
    
    // 8タイル以内なら自動追尾
    if (distance < chaseRange) {
        if (oni2.room === gameState.currentRoom) {
            chasePlayer2();
        } else {
            // 別の部屋から追尾するために部屋間を移動
            moveOni2TowardsPlayer();
        }
    } else {
        // 8タイルより遠い場合は自由に歩き回る
        moveOni2Randomly();
    }
    
    // 衝突判定
    checkOni2Collision();
}

// 鬼2がプレイヤーを追跡
function chasePlayer2() {
    if (gameState.isHiding) return;
    
    const dx = player.x - oni2.x;
    const dy = player.y - oni2.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist > 0.1) {
        const map = rooms[oni2.room].map;
        let newX = oni2.x + (dx / dist) * oni2.speed;
        let newY = oni2.y + (dy / dist) * oni2.speed;
        
        const tileX = Math.floor(newX + 0.5);
        const tileY = Math.floor(newY + 0.5);
        
        if (tileX >= 0 && tileX < COLS && tileY >= 0 && tileY < ROWS) {
            const tile = map[tileY][tileX];
            if (tile !== TILE.WALL && tile !== TILE.DOOR_CLOSED) {
                oni2.x = newX;
                oni2.y = newY;
            }
        }
    }
}

// 鬼2が自由に歩き回る
function moveOni2Randomly() {
    const map = rooms[oni2.room].map;
    
    // ランダムに移動（壁や家具を避ける）
    const directions = [
        { dx: 0, dy: -oni2.speed },  // 上
        { dx: 0, dy: oni2.speed },   // 下
        { dx: -oni2.speed, dy: 0 },  // 左
        { dx: oni2.speed, dy: 0 }    // 右
    ];
    
    // ランダムに方向を選ぶ（時々変更）
    if (!oni2.randomDirection || Math.random() < 0.05) {
        oni2.randomDirection = directions[Math.floor(Math.random() * directions.length)];
    }
    
    let newX = oni2.x + oni2.randomDirection.dx;
    let newY = oni2.y + oni2.randomDirection.dy;
    
    // 衝突判定
    const tileX = Math.floor(newX + 0.5);
    const tileY = Math.floor(newY + 0.5);
    
    if (tileX >= 0 && tileX < COLS && tileY >= 0 && tileY < ROWS) {
        const tile = map[tileY][tileX];
        if (tile !== TILE.WALL && tile !== TILE.DOOR_CLOSED) {
            oni2.x = newX;
            oni2.y = newY;
        } else {
            // 壁にぶつかったら方向を変える
            oni2.randomDirection = directions[Math.floor(Math.random() * directions.length)];
        }
    }
    
    // 時々ドアを通って別の部屋に移動
    if (Math.random() < 0.02) {
        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                if (map[y][x] === TILE.DOOR || map[y][x] === TILE.DOOR_CLOSED) {
                    const dx = x - oni2.x;
                    const dy = y - oni2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < 2) {
                        // ドアに近いなら通過
                        if (map[y][x] === TILE.DOOR_CLOSED) {
                            map[y][x] = TILE.DOOR;
                        }
                        moveOni2ThroughDoor(x, y);
                        return;
                    }
                }
            }
        }
    }
}

// 鬼2の部屋間移動（追尾時）
function moveOni2TowardsPlayer() {
    const map = rooms[oni2.room].map;
    
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y][x] === TILE.DOOR || map[y][x] === TILE.DOOR_CLOSED) {
                const dx = x - oni2.x;
                const dy = y - oni2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 1) {
                    // 閉じたドアは開ける
                    if (map[y][x] === TILE.DOOR_CLOSED) {
                        map[y][x] = TILE.DOOR;
                    }
                    moveOni2ThroughDoor(x, y);
                    return;
                }
                
                oni2.x += (dx / dist) * oni2.speed;
                oni2.y += (dy / dist) * oni2.speed;
                return;
            }
        }
    }
}

// 鬼2がドアを通過
function moveOni2ThroughDoor(doorX, doorY) {
    const oni2Room = oni2.room;
    
    // 2階の部屋から廊下へ
    if (['bedroom1', 'bedroom2', 'study', 'storage', 'bathroom', 'guestroom'].includes(oni2Room)) {
        oni2.room = 'hallway2f';
        if (oni2Room === 'bedroom1') { oni2.x = 3; oni2.y = 5; }
        else if (oni2Room === 'bedroom2') { oni2.x = 7; oni2.y = 5; }
        else if (oni2Room === 'study') { oni2.x = 11; oni2.y = 5; }
        else if (oni2Room === 'storage') { oni2.x = 15; oni2.y = 3; }
        else if (oni2Room === 'bathroom') { oni2.x = 3; oni2.y = 7; }
        else if (oni2Room === 'guestroom') { oni2.x = 17; oni2.y = 6; }
    }
    else if (oni2Room === 'hallway2f') {
        if (gameState.currentRoom === 'bedroom1') { oni2.room = 'bedroom1'; oni2.x = 7; oni2.y = 10; }
        else if (gameState.currentRoom === 'bedroom2') { oni2.room = 'bedroom2'; oni2.x = 7; oni2.y = 10; }
        else if (gameState.currentRoom === 'study') { oni2.room = 'study'; oni2.x = 7; oni2.y = 10; }
        else if (gameState.currentRoom === 'storage') { oni2.room = 'storage'; oni2.x = 7; oni2.y = 10; }
        else if (gameState.currentRoom === 'bathroom') { oni2.room = 'bathroom'; oni2.x = 6; oni2.y = 3; }
        else if (gameState.currentRoom === 'guestroom') { oni2.room = 'guestroom'; oni2.x = 3; oni2.y = 6; }
        else if (rooms[gameState.currentRoom].floor === 1) {
            oni2.room = 'hallway1f';
            oni2.x = 15;
            oni2.y = 10;
        }
    }
    else if (oni2Room === 'hallway1f') {
        if (gameState.currentRoom === 'living') { oni2.room = 'living'; oni2.x = 8; oni2.y = 10; }
        else if (gameState.currentRoom === 'kitchen') { oni2.room = 'kitchen'; oni2.x = 7; oni2.y = 10; }
        else if (gameState.currentRoom === 'entrance') { oni2.room = 'entrance'; oni2.x = 8; oni2.y = 9; }
        else if (gameState.currentRoom === 'dining') { oni2.room = 'dining'; oni2.x = 3; oni2.y = 6; }
        else if (rooms[gameState.currentRoom].floor === 2) {
            oni2.room = 'hallway2f';
            oni2.x = 15;
            oni2.y = 10;
        }
    }
    else if (['living', 'kitchen', 'entrance', 'dining'].includes(oni2Room)) {
        oni2.room = 'hallway1f';
        if (oni2Room === 'living') { oni2.x = 5; oni2.y = 5; }
        else if (oni2Room === 'kitchen') { oni2.x = 10; oni2.y = 5; }
        else if (oni2Room === 'entrance') { oni2.x = 2; oni2.y = 6; }
        else if (oni2Room === 'dining') { oni2.x = 17; oni2.y = 6; }
    }
}

// 鬼2の階段移動
function moveOni2ToStairs() {
    const map = rooms[oni2.room].map;
    
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y][x] === TILE.STAIRS_DOWN || map[y][x] === TILE.STAIRS_UP) {
                const dx = x - oni2.x;
                const dy = y - oni2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 1) {
                    if (oni2.room === 'hallway2f') {
                        oni2.room = 'hallway1f';
                    } else if (oni2.room === 'hallway1f') {
                        oni2.room = 'hallway2f';
                    }
                    return;
                }
                
                oni2.x += (dx / dist) * oni2.speed;
                oni2.y += (dy / dist) * oni2.speed;
                return;
            }
        }
    }
    
    moveOni2TowardsPlayer();
}

// 鬼2との衝突判定
function checkOni2Collision() {
    if (oni2.room !== gameState.currentRoom) return;
    if (gameState.isHiding) return;
    
    const dx = player.x - oni2.x;
    const dy = player.y - oni2.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < 0.8) {
        gameOver();
    }
}

// 階段移動
function moveOniToStairs() {
    const map = rooms[oni.room].map;
    
    // 階段を探す
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y][x] === TILE.STAIRS_DOWN || map[y][x] === TILE.STAIRS_UP) {
                const dx = x - oni.x;
                const dy = y - oni.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 1) {
                    // 階段移動
                    if (oni.room === 'hallway2f') {
                        oni.room = 'hallway1f';
                    } else if (oni.room === 'hallway1f') {
                        oni.room = 'hallway2f';
                    }
                    return;
                }
                
                oni.x += (dx / dist) * oni.speed;
                oni.y += (dy / dist) * oni.speed;
                return;
            }
        }
    }
    
    // 階段がない部屋なら廊下へ
    moveOniTowardsPlayer();
}

// 鬼との衝突判定
function checkOniCollision() {
    if (oni.room !== gameState.currentRoom) return;
    
    // 隠れている時は捕まらない
    if (gameState.isHiding) return;
    
    const dx = player.x - oni.x;
    const dy = player.y - oni.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    if (dist < 0.8) {
        gameOver();
    }
}

// メッセージ表示
function showMessage(text) {
    const messageBox = document.getElementById('message-box');
    messageBox.textContent = text;
    messageBox.style.color = '#fff';
    
    setTimeout(() => {
        messageBox.style.color = '#666';
    }, 2000);
}

// タイプライターのタイマーID
let typeWriterTimer = null;
let currentDialogueText = '';

// 吹き出し表示（1文字ずつ表示）
function showDialogue(text) {
    const dialogueBox = document.getElementById('dialogue-box');
    const dialogueText = document.getElementById('dialogue-text');
    dialogueBox.classList.remove('dialogue-hidden');
    dialogueText.textContent = '';
    currentDialogueText = text;
    
    // 前のタイマーをクリア
    if (typeWriterTimer) {
        clearInterval(typeWriterTimer);
        typeWriterTimer = null;
    }
    
    // すぐにスキップ可能にする
    gameState.canSkipDialogue = true;
    gameState.dialogueFinished = false;
    
    // 1文字ずつ表示
    let index = 0;
    typeWriterTimer = setInterval(() => {
        if (index < text.length) {
            dialogueText.textContent += text[index];
            // 文字ごとに音を鳴らす（空白と改行以外）
            if (text[index] !== ' ' && text[index] !== '　' && text[index] !== '\n') {
                playSound('text');
            }
            index++;
        } else {
            clearInterval(typeWriterTimer);
            typeWriterTimer = null;
            gameState.dialogueFinished = true;
        }
    }, 50); // 50msごとに1文字
}

// スキップ時に残りの文字を一気に表示
function skipDialogue() {
    if (typeWriterTimer) {
        clearInterval(typeWriterTimer);
        typeWriterTimer = null;
    }
    const dialogueText = document.getElementById('dialogue-text');
    dialogueText.textContent = currentDialogueText;
    gameState.dialogueFinished = true;
}

// 吹き出し非表示
function hideDialogue() {
    const dialogueBox = document.getElementById('dialogue-box');
    dialogueBox.classList.add('dialogue-hidden');
}

// 次の台詞へ進む
function advanceDialogue() {
    if (!gameState.isDialogue) return;
    
    // タイマーをクリア（出力中でも次に進める）
    if (typeWriterTimer) {
        clearInterval(typeWriterTimer);
        typeWriterTimer = null;
    }
    
    gameState.dialogueIndex++;
    
    if (gameState.dialogueIndex >= openingDialogues.length) {
        // 全台詞終了
        gameState.isDialogue = false;
        hideDialogue();
        showMessage('Move: Arrow keys / Door & Locker: SPACE');
    } else {
        // 次の台詞を表示
        showDialogue(openingDialogues[gameState.dialogueIndex]);
    }
}

// オープニング開始
function startOpening() {
    gameState.isDialogue = true;
    gameState.dialogueIndex = 0;
    showDialogue(openingDialogues[0]);
}

// ゲームオーバー
function gameOver() {
    gameState.gameOver = true;
    playSound('gameover');
    stopBGM();
    
    setTimeout(() => {
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('gameover-screen').classList.add('active');
    }, 500);
}

// ゲームクリア
function gameClear() {
    gameState.gameClear = true;
    const clearTime = Math.floor((Date.now() - gameState.startTime) / 1000);
    
    playSound('clear');
    stopBGM();
    
    document.getElementById('clear-time').textContent = `Time: ${Math.floor(clearTime / 60)}min ${clearTime % 60}sec`;
    
    setTimeout(() => {
        document.getElementById('game-screen').classList.remove('active');
        document.getElementById('clear-screen').classList.add('active');
    }, 500);
}

// ===== サウンド関連 =====
let bgmAudio = null;
let chaseBgmAudio = null;
let isChaseMusic = false;

function initAudio() {
    // 通常BGM（chase2）
    bgmAudio = new Audio();
    bgmAudio.loop = true;
    bgmAudio.volume = 0.4;  // 音量を上げた
    bgmAudio.src = 'sounds/chase2.mp3';
    
    // 追跡BGM（鬼が近くにいる時 - chase1）
    chaseBgmAudio = new Audio();
    chaseBgmAudio.loop = true;
    chaseBgmAudio.volume = 0.15;  // 音量下げた
    chaseBgmAudio.src = 'sounds/chase1.mp3';
}

function playBGM() {
    // 通常BGMを再生
    bgmAudio.play().catch(() => {
        console.log('BGM再生失敗');
    });
}

function stopBGM() {
    if (bgmAudio) {
        bgmAudio.pause();
        bgmAudio.currentTime = 0;
    }
    if (chaseBgmAudio) {
        chaseBgmAudio.pause();
        chaseBgmAudio.currentTime = 0;
    }
    isChaseMusic = false;
}

// 鬼との距離に応じてBGM切り替え＆音量調整
function updateBGM() {
    if (gameState.gameOver || gameState.gameClear) return;
    
    const chaseRange = TILE_SIZE * 8; // 8タイル分の距離から追跡BGM開始
    
    // 鬼1との距離を計算
    let distance = Infinity;
    if (oni.room === gameState.currentRoom) {
        const dx = (oni.x - player.x) * TILE_SIZE;
        const dy = (oni.y - player.y) * TILE_SIZE;
        distance = Math.sqrt(dx * dx + dy * dy);
    }
    
    // 鬼2との距離を計算
    let distance2 = Infinity;
    if (oni2.room === gameState.currentRoom) {
        const dx2 = (oni2.x - player.x) * TILE_SIZE;
        const dy2 = (oni2.y - player.y) * TILE_SIZE;
        distance2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
    }
    
    // 近い方を使う
    distance = Math.min(distance, distance2);
    
    // 8タイル以内なら追跡BGM
    const oniNearby = distance < chaseRange;
    
    // BGM切り替え
    if (oniNearby && !isChaseMusic) {
        // 追跡BGMに切り替え
        bgmAudio.pause();
        chaseBgmAudio.currentTime = 0;
        chaseBgmAudio.play().catch(() => {});
        isChaseMusic = true;
    } else if (!oniNearby && isChaseMusic) {
        // 通常BGMに戻す
        chaseBgmAudio.pause();
        bgmAudio.play().catch(() => {});
        isChaseMusic = false;
    }
    
    // 距離に応じて追跡BGMの音量を調整
    if (isChaseMusic && distance < chaseRange) {
        // 8タイル = 0.01、0タイル = 0.3 に比例
        // 距離が近いほど音量が大きい
        const minVolume = 0.01;
        const maxVolume = 0.3;
        const ratio = 1 - (distance / chaseRange); // 0（遠い）〜1（近い）
        const volume = minVolume + (maxVolume - minVolume) * ratio;
        chaseBgmAudio.volume = Math.min(maxVolume, Math.max(minVolume, volume));
    }
}

// 共有AudioContext（再利用）
let sharedAudioCtx = null;

function getAudioContext() {
    if (!sharedAudioCtx) {
        sharedAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return sharedAudioCtx;
}

function playSound(type) {
    try {
        const audioCtx = getAudioContext();
        
        // AudioContextがsuspendedの場合はresumeする
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        switch (type) {
            case 'door':
                oscillator.frequency.value = 200;
                gainNode.gain.value = 0.1;
                oscillator.start();
                oscillator.stop(audioCtx.currentTime + 0.1);
                break;
            case 'key':
                oscillator.frequency.value = 800;
                gainNode.gain.value = 0.1;
                oscillator.start();
                setTimeout(() => oscillator.frequency.value = 1000, 100);
                oscillator.stop(audioCtx.currentTime + 0.3);
                break;
            case 'gameover':
                oscillator.frequency.value = 150;
                gainNode.gain.value = 0.2;
                oscillator.start();
                setTimeout(() => oscillator.frequency.value = 100, 200);
                oscillator.stop(audioCtx.currentTime + 0.5);
                break;
            case 'clear':
                oscillator.frequency.value = 523;
                gainNode.gain.value = 0.1;
                oscillator.start();
                setTimeout(() => oscillator.frequency.value = 659, 150);
                setTimeout(() => oscillator.frequency.value = 784, 300);
                oscillator.stop(audioCtx.currentTime + 0.5);
                break;
            case 'text':
                // テキスト表示音（低めの短い音）
                oscillator.frequency.value = 300;
                oscillator.type = 'square';
                gainNode.gain.value = 0.01;
                oscillator.start();
                oscillator.stop(audioCtx.currentTime + 0.03);
                break;
        }
    } catch (e) {
        // エラーを無視（音が鳴らなくても続行）
    }
}

// ===== 入力処理 =====
document.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            keys.up = true;
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            keys.down = true;
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            keys.left = true;
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            keys.right = true;
            break;
        case ' ':
            if (!keys.space) {
                keys.space = true;
                // 吹き出し表示中なら台詞を進める
                if (gameState.isDialogue) {
                    advanceDialogue();
                } else {
                    interactWithDoor();
                }
            }
            e.preventDefault();
            break;
    }
});

document.addEventListener('keyup', (e) => {
    switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            keys.up = false;
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            keys.down = false;
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            keys.left = false;
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            keys.right = false;
            break;
        case ' ':
            keys.space = false;
            break;
    }
});

// ===== ゲーム初期化・メインループ =====
function initGame() {
    // 状態リセット
    gameState = {
        currentFloor: 2,
        currentRoom: 'bedroom1',
        hasKey: false,
        gameOver: false,
        gameClear: false,
        startTime: Date.now(),
        doorStates: {},
        isHiding: false,
        hideLockerPos: null,
        lockerClosed: false,
        lockerFullyClosed: false,
        lockerOpened: false,
        hideStartTime: null,
        // 吹き出し関連
        isDialogue: false,
        dialogueIndex: 0,
        canSkipDialogue: true,
        dialogueFinished: false,
        // 鬼がロッカーに接近中
        oniApproachingLocker: false,
        lockerTargetX: null,
        lockerTargetY: null,
        oniReachedLocker: false
    };
    
    // プレイヤー初期位置（寝室1のドア付近、家具を避けて）
    player.x = 6;
    player.y = 6;
    
    // 鬼の初期位置（2階 - ランダム）
    const floor2Rooms = ['hallway2f', 'bedroom1', 'bedroom2', 'study', 'storage', 'bathroom', 'guestroom'];
    const randomRoom2F = floor2Rooms[Math.floor(Math.random() * floor2Rooms.length)];
    
    // 2階各部屋の中央付近の位置を設定
    const room2FPositions = {
        'hallway2f': { x: 10, y: 6 },
        'bedroom1': { x: 5, y: 5 },
        'bedroom2': { x: 5, y: 5 },
        'study': { x: 5, y: 5 },
        'storage': { x: 5, y: 5 },
        'bathroom': { x: 4, y: 4 },
        'guestroom': { x: 5, y: 5 }
    };
    
    // 鬼の初期位置を確実に設定
    oni.room = randomRoom2F;
    oni.x = room2FPositions[randomRoom2F].x;
    oni.y = room2FPositions[randomRoom2F].y;
    oni.floor = 2;
    oni.returningToStorage = false;
    oni.lastMoveTime = 0;
    
    // 鬼2の初期位置（1階 - ランダム）
    const floor1Rooms = ['hallway1f', 'living', 'kitchen', 'entrance', 'dining'];
    const randomRoom1F = floor1Rooms[Math.floor(Math.random() * floor1Rooms.length)];
    
    // 1階各部屋の中央付近の位置を設定
    const room1FPositions = {
        'hallway1f': { x: 10, y: 6 },
        'living': { x: 6, y: 5 },
        'kitchen': { x: 5, y: 5 },
        'entrance': { x: 5, y: 6 },
        'dining': { x: 5, y: 5 }
    };
    
    // 鬼2の初期位置を確実に設定
    oni2.room = randomRoom1F;
    oni2.x = room1FPositions[randomRoom1F].x;
    oni2.y = room1FPositions[randomRoom1F].y;
    oni2.floor = 1;
    oni2.returningToStorage = false;
    oni2.lastMoveTime = 0;
    
    // マップ生成
    generateMaps();
    placeKey();
    placeDecorations(); // 血と蜘蛛の巣を配置
    
    // オーディオ初期化
    initAudio();
    
    // オープニング開始
    startOpening();
}

function gameLoop() {
    movePlayer();
    moveOni();
    moveOni2();
    
    // ロッカーに入って1秒後にnohide画像に切り替え
    if (gameState.isHiding && gameState.hideStartTime && !gameState.lockerFullyClosed) {
        if (Date.now() - gameState.hideStartTime > 1000) {
            gameState.lockerFullyClosed = true;
        }
    }
    
    // BGM切り替えチェック（鬼が視界内にいるか）
    updateBGM();
    
    draw();
    requestAnimationFrame(gameLoop);
}

// ===== イベントリスナー =====
document.getElementById('start-btn').addEventListener('click', () => {
    // ローディング表示
    document.getElementById('start-btn').textContent = 'Loading...';
    document.getElementById('start-btn').disabled = true;
    
    // 画像をロードしてからゲーム開始
    loadImages(() => {
        document.getElementById('title-screen').classList.remove('active');
        document.getElementById('game-screen').classList.add('active');
        initGame();
        playBGM();
        gameLoop();
    });
});

document.getElementById('retry-btn').addEventListener('click', () => {
    document.getElementById('gameover-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    initGame();
    playBGM();
});

document.getElementById('replay-btn').addEventListener('click', () => {
    document.getElementById('clear-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');
    initGame();
    playBGM();
});

