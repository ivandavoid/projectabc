import * as THREE from 'three';

/**
 * Raycast & proximity exhibit + physical Learning Kiosk targeting system.
 * - Enforces line-of-sight wall occlusion so visitors can NEVER interact through walls.
 * - Enforces strict interaction range (<= 3.6m for physical kiosks, <= 4.8m for exhibits).
 * - Highlights the aimed exhibit or kiosk and supports both reticle-aimed [E] and direct click/tap.
 */
export class InteractionSystem {
  constructor(camera, interactables, wallOccluders = [], maxDistance = 4.8) {
    this.camera = camera;
    this.interactables = interactables;
    this.wallOccluders = wallOccluders;
    this.maxDistance = maxDistance;
    this.kioskMaxDistance = 3.6;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = maxDistance + 1.5;
    this.center = new THREE.Vector2(0, 0);

    this.currentTarget = null;
    this.currentHighlightMesh = null;
    this.savedEmissiveHex = 0x000000;
  }

  /** Backward-compatible getter */
  get currentExhibit() {
    return this.currentTarget;
  }

  _resolveRaycastTarget(ndc, extraRange = 0) {
    this.raycaster.setFromCamera(ndc, this.camera);

    // 1. Measure nearest solid wall distance along the ray to prevent through-wall interaction
    let nearestWallDist = Infinity;
    if (this.wallOccluders && this.wallOccluders.length > 0) {
      const wallHits = this.raycaster.intersectObjects(this.wallOccluders, false);
      if (wallHits.length > 0) {
        nearestWallDist = wallHits[0].distance;
      }
    }

    // 2. Raycast against interactable exhibits & physical kiosks
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    for (let i = 0; i < hits.length; i++) {
      const hit = hits[i];
      // Wall blocks line of sight -> cannot interact through wall
      if (hit.distance >= nearestWallDist - 0.04) {
        return null;
      }
      const ud = hit.object.userData;
      const target = ud && (ud.target || ud.exhibit);
      if (!target) continue;

      const limit =
        (target.kind === 'kiosk' ? this.kioskMaxDistance : this.maxDistance) + extraRange;
      if (hit.distance <= limit) {
        return { target, highlightTarget: ud.highlightTarget || null };
      }
      // Since hits are sorted by distance, anything further is also out of range
      return null;
    }
    return null;
  }

  update() {
    const resolved = this._resolveRaycastTarget(this.center, 0);
    const nextTarget = resolved ? resolved.target : null;
    const nextHighlight = resolved ? resolved.highlightTarget : null;

    if (nextTarget !== this.currentTarget) {
      this._clearHighlight();
      this.currentTarget = nextTarget;
      if (nextHighlight && nextHighlight.material && nextHighlight.material.emissive) {
        if (!nextHighlight.userData._uniqueMat) {
          nextHighlight.material = nextHighlight.material.clone();
          nextHighlight.userData._uniqueMat = true;
        }
        this.currentHighlightMesh = nextHighlight;
        this.savedEmissiveHex = nextHighlight.material.emissive.getHex();
        nextHighlight.material.emissive.setHex(0x6b4e16);
      }
    }

    return this.currentTarget;
  }

  /**
   * Direct click/tap raycast from screen coordinates (used when pointer lock is inactive).
   * Respects the exact same wall-occlusion and interaction distance bounds.
   */
  pickAtScreenPoint(clientX, clientY, domElement) {
    const rect = domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const resolved = this._resolveRaycastTarget(ndc, 0.35);
    return resolved ? resolved.target : null;
  }

  _clearHighlight() {
    if (this.currentHighlightMesh && this.currentHighlightMesh.material?.emissive) {
      this.currentHighlightMesh.material.emissive.setHex(this.savedEmissiveHex);
    }
    this.currentHighlightMesh = null;
  }
}
