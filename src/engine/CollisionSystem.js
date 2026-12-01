import { PLAYER_RADIUS } from '../config/layout.js';

/**
 * Axis-aligned bounding box (AABB) 2D collision system for museum walls, columns,
 * door jambs, and display pedestals. Uses axis-separated resolution for smooth wall sliding.
 */
export class CollisionSystem {
  constructor() {
    this.obstacles = [];
  }

  /**
   * Register a solid rectangular obstacle on the X-Z plane.
   */
  addBox(minX, maxX, minZ, maxZ, tag = '') {
    this.obstacles.push({
      minX: Math.min(minX, maxX),
      maxX: Math.max(minX, maxX),
      minZ: Math.min(minZ, maxZ),
      maxZ: Math.max(minZ, maxZ),
      tag,
    });
  }

  /**
   * Register a centered box obstacle (used for pedestals and columns).
   */
  addCenteredBox(cx, cz, width, depth, tag = '') {
    this.addBox(cx - width / 2, cx + width / 2, cz - depth / 2, cz + depth / 2, tag);
  }

  /**
   * Check whether a circle at (x, z) with radius `r` intersects any registered obstacle.
   */
  collides(x, z, r = PLAYER_RADIUS) {
    for (let i = 0; i < this.obstacles.length; i++) {
      const b = this.obstacles[i];
      if (x + r > b.minX && x - r < b.maxX && z + r > b.minZ && z - r < b.maxZ) {
        return true;
      }
    }
    return false;
  }

  /**
   * Resolve movement from (curX, curZ) to (nextX, nextZ) with smooth axis-separated wall sliding.
   */
  resolveMovement(curX, curZ, nextX, nextZ, r = PLAYER_RADIUS) {
    let finalX = curX;
    let finalZ = curZ;

    // Test X axis independently
    if (!this.collides(nextX, curZ, r)) {
      finalX = nextX;
    } else {
      // Binary nudge close to wall without penetrating
      const midX = (curX + nextX) * 0.5;
      if (!this.collides(midX, curZ, r)) finalX = midX;
    }

    // Test Z axis independently against updated finalX
    if (!this.collides(finalX, nextZ, r)) {
      finalZ = nextZ;
    } else {
      const midZ = (curZ + nextZ) * 0.5;
      if (!this.collides(finalX, midZ, r)) finalZ = midZ;
    }

    return { x: finalX, z: finalZ };
  }
}
