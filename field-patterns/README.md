# Field Patterns

Small executable studies of recurrence, fragmentation, accumulation, deviation, and redistribution.

These are experiments, not a single prescribed pipeline. Each behavior can run independently. The observations are part of the record; outputs from randomized experiments will vary between runs.

## Structure

- `flood/`: continuous recurrence and nested sequences
- `foam/`: splitting, stretching, fading, and redistribution under pressure
- `curiosity/`: small deviations, echoes, and self-reference
- `patterns/`: compact reference forms for pulse, modular fragments, and compression
- `notes/`: working observations and open questions

## Run

From the repository root:

```bash
python field-patterns/flood/endless_pulse.py
python field-patterns/foam/foam_field.py
python field-patterns/foam/foam_signal.py
python field-patterns/curiosity/curiosity_stamp.py
python field-patterns/curiosity/curiosity_field.py
```

The flood script is bounded by default. Pass `--infinite` only when an intentionally unbounded stream is wanted.

Randomized foam runs are non-deterministic. Set a seed in the function call when a repeatable run is useful.

## Working principle

No fixed order is imposed among the behaviors. A pulse may branch; fragments may meet; density may build, disperse, and re-form elsewhere. The sequence is an observation aid, not a rule the system must obey.
