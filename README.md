# Access Brief

A browser-based triage prototype for campus facilities teams, site operators, and accessibility volunteers. Paste a description of an access barrier, review a category and its word cues, then copy a handoff with the original wording and a suggested team.

- [Try the app](https://jo2234.github.io/access-brief/)
- [Watch the 42-second walkthrough or read the illustrated walkthrough](https://jo2234.github.io/access-brief/docs/)
- [Reproduce the model checks](tests/evaluation.mjs)

## Run it

```sh
python3 -m http.server 8000
# Open http://localhost:8000
node tests/evaluation.mjs
```

Load **Station lift**, then click **Analyze report**. The classifier suggests **Lift outage** and shows cues such as “lift,” “elevator,” and “platform.” Confirm or change the category to unlock the handoff. Try **Unclear report** to see how manual review works.

## Model and scope

The JavaScript implementation fits a Laplace-smoothed multinomial naïve Bayes model at page load. Features are unique normalized English words. Five labels have 12 synthetic training descriptions each and uniform priors. Word cues show terms with the highest log-likelihood advantage over the runner-up. A review rule defers when the evidence is sparse or when the two leading scores are too close. Scores show the model's relative preference and lack empirical calibration.

All classification happens in the browser. The static app uses no API, analytics, storage, login, paid services, or dependencies at runtime. It produces a draft for human review and includes the original description. Team names are generic and should be checked against local reporting routes.

The 26 separate synthetic QA examples yielded 18 correct suggestions and two deferrals across 20 labeled examples, plus six deferrals on six sparse or unrelated examples. These examples do not estimate real-world accuracy. The model handles one issue at a time and has no real-world or multilingual validation. It can miss paraphrases, misread negation, and miss a secondary issue. For example, “A heap of cardboard blocks the walkway outside the library” goes to manual review because the corpus contains too little matching vocabulary.

## Build and attribution

Built with AI coding agents (OpenAI GPT-6.2 Sol via Codex, coordinated by Claude Opus 5.5) directed by Johan. Johan is the solo human entrant and directed the campaign. The agents scoped this project and generated the application, synthetic examples, evaluation, visual design, documentation, and walkthrough on 1 December 2026 during AI OpenBuild. The prototype uses the pre-existing naïve Bayes method and standard browser APIs. No pre-trained model weights, external dataset, model provider, or third-party runtime library is included.

MIT license.
