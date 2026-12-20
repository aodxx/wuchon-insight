# Product Requirements — WUCHON INSIGHT

## User goal
The user wants a good-looking app to browse the information in the supplied Google Sheet instead of reading the raw spreadsheet grid.

## Requirements
1. Present a clear Thai-language operational overview, including events, logged matches, completion, prize pool, and production channel mix, based on values in the source sheet.
2. Provide separate views for match records, upcoming fight program, automation activity, and creator feedback where source data exists.
3. Provide match search and filters for publishing status and production track.
4. Keep the app read-only. Never modify the source spreadsheet.
5. Link to the original Google Sheet for verification and access to the full source data.
6. Clearly disclose that displayed values are a snapshot, not live-synchronized data, and show its date.
7. Provide a responsive layout suitable for desktop and mobile, with readable Thai typography and accessible interactive controls.
8. Do not fabricate values when source cells are blank. Surface missing engagement data as unavailable.

## Source
Google Sheet ID `1Rm3zGkspiyrEugi4f_vjGxz8O6flTpOuoEaTVBXo0rU`, titled “WUCHON INSIGHT - Master Production Tracker”. Relevant tabs: Dashboard, Match_Log, Event_Master, Run_Log, Creator_Feedback, Fight_Program, Job_Queue, Error_Log.

## Limitations for this release
Data is a point-in-time frontend snapshot; live refresh requires a separately authorized source connection and is not represented as available.
