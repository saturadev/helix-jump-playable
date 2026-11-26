import { Ad } from 'playables';
import { BallControll } from './BallControll.js';

export function InstallHooks(config) {
  const endCard = config.endCard || {};
  const number = (value, fallback) => (typeof value === 'number' ? value : fallback);
  const enter = BallControll.prototype.OnCollisionEnter;
  BallControll.prototype.OnCollisionEnter = function (collision) {
    const live = this._canJump;
    enter.call(this, collision);
    if (!live) return;
    if (collision.gameObject.CompareTag('danger')) Ad.scheduleEndCard(number(endCard.delayLose, 0.6), { title: endCard.loseTitle });
    if (collision.gameObject.CompareTag('end')) Ad.scheduleEndCard(number(endCard.delayWin, 0.6), { title: endCard.winTitle });
  };
}
