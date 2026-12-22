# SilentBot AI

**Release reference:** 1.5.0  
**Website:** [silentbotai.com](https://silentbotai.com/)  
**Support terminal:** [silentbot.online/silent-bot](https://silentbot.online/silent-bot)

SilentBot AI is the Silent Bot Online assistant project. The target is a first-party response system that answers supported questions from Silent Bot Online's verified information and handles documented keywords through explicit rules. It should say when it has no verified answer. This is a release goal, not a claim that it is already deployed or that a proprietary language model exists.

## Website and repository

The production website and this repository are separate release targets. Do not treat a commit here as a website deployment. The existing website layout should be preserved during backend repairs. A page that opens is not proof that its database or response endpoints are working.

## Production roadmap

1. **Restore and verify the current backend.** Identify the deployed source, back up files and the existing database, verify the database connection and grants, and retain a rollback copy. Never publish credentials, backups, or user records.
2. **Keep the input and output contract.** Route a question to verified public information, or match an explicit product keyword. Return the answer, its source where relevant, or a clear limit. User text is not a system command and must never execute as shell code.
3. **Prove it on staging.** Verify Bengali and English questions, supported keywords, unsupported requests, failure handling, and the same desktop/mobile template. Do not count demo fallback text as a server response.
4. **Release responsibly.** Review the source change, run tests, verify a staging restore, deploy the tested backend, and recheck the same public user flows. Record the source commit and rollback reference. Disable obsolete provider configuration only after the replacement passes.

No model-provider, resumable-stream, or session-replay capability is claimed as part of this release documentation.
