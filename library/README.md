# Snachit project library

This directory is the source of truth for project documentation and milestone records.

## Structure

- docs/ — product scope, use cases, user flows, test coverage, and demo instructions.
- milestones/ — one file per milestone, containing its approved brief, status, progress log, verification record, and remaining work.
- MILESTONES.md — milestone index and current status.
- MILESTONE_TEMPLATE.md — template for creating future milestone records.
- CHANGELOG.md — chronological progress notes across milestones.

## Milestone progress logging

For each implementation change made under a milestone:

1. As work proceeds, update that milestone’s file with what changed, files or systems affected, checks actually run, and remaining work.
2. Add a concise dated progress note to CHANGELOG.md that points to the milestone file.
3. Record open decisions and unverified acceptance criteria in the milestone file.
4. Do not mark a milestone complete until its acceptance criteria are implemented and verified.

This library is the running milestone record. Git commits and GitHub publishing are separate actions and are not implied by updating these documents. Never record a check or acceptance test as passed unless it was run.
