import { MonoBehaviour, Vector3, Mathf, Time, Space } from 'playables';

export class ScreenControl extends MonoBehaviour {
  _prevPos = Vector3.zero;
  _posDelta = Vector3.zero;
  _rotationSpeed = 0;
  _rotationDamping = 0;
  _rotationVelocity = 0;
  _dragged = false;

  OnBeginDrag(eventData) {
    this._dragged = true;
  }

  OnDrag(eventData) {
    this._rotationVelocity = eventData.delta.x * this._rotationSpeed;
    this.transform.Rotate(Vector3.up, -this._rotationVelocity, Space.Self);
  }

  OnEndDrag(eventData) {
    this._dragged = false;
  }

  Start() {}

  Update() {
    if (!this._dragged && !Mathf.Approximately(this._rotationVelocity, 0)) {
      const deltaVelocity = Mathf.Min(Mathf.Sign(this._rotationVelocity) * Time.deltaTime * this._rotationDamping, Mathf.Sign(this._rotationVelocity) * this._rotationVelocity);
      this._rotationVelocity -= deltaVelocity;
      this.transform.Rotate(Vector3.up, -this._rotationVelocity, Space.Self);
    }
  }
}
