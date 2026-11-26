import { MonoBehaviour, Vector3, Debug, WaitForSeconds } from 'playables';

export class BallControll extends MonoBehaviour {
  _rb = null;
  _force = 0;
  _deadTime = 0.3;
  _canJump = true;

  Start() {
    this._canJump = true;
  }

  Update() {}

  OnCollisionEnter(collision) {
    if (this._canJump) {
      if (collision.gameObject.CompareTag('safe')) {
        Debug.Log('safe');
        this._rb.AddForce(Vector3.up.mul(this._force));
        this._canJump = false;
        this.StartCoroutine(this.WaitToJump());
      }
      if (collision.gameObject.CompareTag('danger')) {
        Debug.Log('game over');
      }
      if (collision.gameObject.CompareTag('end')) {
        Debug.Log('Finished');
      }
    }
  }

  *WaitToJump() {
    yield new WaitForSeconds(this._deadTime);
    this._canJump = true;
  }
}
