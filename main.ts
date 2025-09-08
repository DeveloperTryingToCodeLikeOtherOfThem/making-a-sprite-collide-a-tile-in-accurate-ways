 namespace tilemaps {
     export function create(): number {
         let _kind: number 
         if(_kind === undefined) _kind = 1000
         return _kind
     }
    
    //% isKind
    export const Tile = tilemaps.create()

     export class CreateTileCollisionsAndSizeOfTile {
         constructor() {}

         createTileSizeAndCollision(tile: Image, sprite: Sprite, ox: number, oy: number, location: tiles.Location) {
             
                 let tileSprite = sprites.create(tile, Tile)
                 tiles.placeOnTile(tileSprite, location)
           
                 forever(() => {
                     if (sprite.overlapsWith(tileSprite) && sprite.x <= tileSprite.x) {
                         sprite.x -= ox
                     } else if (sprite.overlapsWith(tileSprite) && sprite.x >= tileSprite.x) {
                         sprite.x += ox
                     }

                     if (sprite.overlapsWith(tileSprite) && sprite.y <= tileSprite.y) {
                         sprite.y -= oy
                     } else if (sprite.overlapsWith(tileSprite) && sprite.y <= tileSprite.y) {
                         sprite.y -= oy
                     }
             }) 
         }
     }
 }