import * as THREE from 'three';

/**
 * Raycast & proximity exhibit targeting system.
 * Highlights the exhibit directly in front of the visitor (within museum viewing range)
 * and supports both reticle-aimed [E]/button interaction and direct pointer clicks.
 */
export class InteractionSystem {
  constructor(camera, interactables, maxDistance = 5.4) {
    this.camera = camera;
    this.interactables = interactables;
    this.maxDistance = maxDistance;

    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = maxDistance;
    this.center = new THREE.Vector2(0, 0);

    this.currentExhibit = null;
    this.currentHighlightMesh = null;
    this.savedEmissiveHex = 0x000000;
  }

  update() {
    this.raycaster.setFromCamera(this.center, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);

    let nextExhibit = null;
    let nextHighlight = null;

    if (hits.length > 0 && hits[0].distance <= this.maxDistance) {
      const ud = hits[0].object.userData;
      if (ud && ud.exhibit) {
        nextExhibit = ud.exhibit;
        nextHighlight = ud.highlightTarget || null;
      }
    }

    if (nextExhibit !== this.currentExhibit) {
      this._clearHighlight();
      this.currentExhibit = nextExhibit;
      if (nextHighlight && nextHighlight.material && nextHighlight.material.emissive) {
        // Clone shared gold material on first highlight to avoid lighting every frame at once
        if (!nextHighlight.userData._uniqueMat) {
          nextHighlight.material = nextHighlight.material.clone();
          nextHighlight.userData._uniqueMat = true;
        }
        this.currentHighlightMesh = nextHighlight;
        this.savedEmissiveHex = nextHighlight.material.emissive.getHex();
        nextHighlight.material.emissive.setHex(0x6b4e16);
      }
    }

    return this.currentExhibit;
  }

  /**
   * Direct click/tap raycast from screen coordinates (used when pointer lock is inactive).
   */
  pickAtScreenPoint(clientX, clientY, domElement) {
    const rect = domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);
    if (hits.length > 0 && hits[0].distance <= this.maxDistance + 1.4) {
      return hits[0].object.userData?.exhibit || null;
    }
    return null;
  }

  _clearHighlight() {
    if (this.currentHighlightMesh && this.currentHighlightMesh.material?.emissive) {
      this.currentHighlightMesh.material.emissive.setHex(this.savedEmissiveHex);
    }
    this.currentHighlightMesh = null;
  }
}
