# Teacher guide — How a model learns from examples

## Frame

- Duration: 90 minutes
- Prerequisites: previous session and algebra stated in the lesson
- Evidence: Established mechanisms; numerical simplifications are pedagogical.

## Observable objectives

- Distinguish model training from model use.
- Explain the role of examples, error, and parameters.
- Run one simple numerical update.

## Run of show

1. 0–10 min — diagnostic and vocabulary
2. 10–35 min — board mechanism, shapes before formulas
3. 35–55 min — paired worked example
4. 55–75 min — causal lab; change one variable at a time
5. 75–90 min — exercises, correction, and exit ticket

## Concept notes

### 1. An example and a target

An example shows an input and the expected answer. For “the sky is…”, the target may be “blue”. A target is not a magic rule; it provides a comparison signal.

### 2. The prediction

The model uses its current parameters to propose an answer. Early predictions may be wrong because its settings do not yet capture the pattern.

### 3. Measure the error

A loss function turns the gap between prediction and target into a number. A smaller loss means a better prediction here, not a guarantee of general truth.

`error = target − prediction`

### 4. Adjust one parameter

A parameter is a learned numerical setting. We move it slightly in a direction that reduces error. The step must remain small enough to learn without overshooting.

`new weight = old weight + learning rate × error`

### 5. Repeat across many examples

One example is not enough. Pre-training repeats the loop across huge collections, using varied batches so parameters capture reusable regularities.

### 6. Training ≠ conversation

During a conversation, the model applies already learned parameters. Chat context affects the current answer but normally does not rewrite model weights.

## Demonstrated example

With weight 0.4, input 2, and target 1: prediction 0.8, error 0.2. With learning rate 0.1, the weight increases slightly. The lab shows the new prediction moving closer to 1.

## Misconceptions to intercept

- A known formula does not guarantee a precise product implementation.
- A fixed state is neither perfect nor infinite.
- A visualization explains local causality, not all model behavior.

## Assessment rubric

- 0: repeats vocabulary without a causal chain
- 1: traces the mechanism with help
- 2: computes and explains one limitation
- 3: compares an alternative and classifies evidence

## Honest boundary

This one-weight loop is a teaching model. Real models have many parameters, gradients, and optimizers.
