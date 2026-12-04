import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  decrement,
  increment,
  incrementByAmount,
  reset,
  selectCounterValue,
} from "../store/slices/counterSlice";

export function Counter() {
  const count = useAppSelector(selectCounterValue);
  const dispatch = useAppDispatch();

  return (
    <section className="redux-counter" aria-label="Демо лічильник Redux">
      <div className="redux-counter__header">
        <span className="redux-counter__title">Redux Counter Slice</span>
        <span className="redux-counter__value">{count}</span>
      </div>
      <div className="redux-counter__actions">
        <button
          type="button"
          className="redux-counter__btn"
          onClick={() => dispatch(decrement())}
        >
          -1
        </button>
        <button
          type="button"
          className="redux-counter__btn"
          onClick={() => dispatch(increment())}
        >
          +1
        </button>
        <button
          type="button"
          className="redux-counter__btn"
          onClick={() => dispatch(incrementByAmount(5))}
        >
          +5
        </button>
        <button
          type="button"
          className="redux-counter__btn redux-counter__btn--reset"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
