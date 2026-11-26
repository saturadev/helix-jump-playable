import { MonoBehaviour, Vector3 } from 'playables';

export class CameraControl extends MonoBehaviour {
  target = null;
  offset = new Vector3();
  smoothSpeed = 0;

  Start() {
    this.offset = this.transform.position.sub(this.target.position);
  }

  Update() {
    const newPos = Vector3.Lerp(this.transform.position, this.offset.add(this.target.position), this.smoothSpeed);
    this.transform.position = newPos;
  }
}
