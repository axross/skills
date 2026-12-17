# Plain-text components

These diagrams show low-fidelity elements in the states that change where a
task goes. Copy a piece when a screen needs it, and replace the sample words
with the real content of your task. The error states and a user turning
away say where the user lands, what is kept and what they can do next. How
a state looks and how it is made perceptible are decided later, with the
visual design.

## Marks

The same mark means the same thing on every screen, because a mark that
changes meaning reads as a difference nobody decided.

```text
[ Save ]            an action the user can take
[[ Save ]]          the primary action on this screen
[[ Saving... ]]     the primary action while it runs, not pressable again
[- Save -]          an action that is not available yet
|______________|    a text field
|-- reason --|      a field that is not available yet, and why
( ) Weekly          one choice among several, not chosen
(o) Daily           the chosen one
[ ] Email me        an option that can be on or off, currently off
[x] Email me        the same option, on
< Back              return to the previous place
--->                the path when the action succeeds
- - ->              the path when it fails or the user turns away
[length, intent]    words not yet written, labeled by size and purpose
|Choose...     v|   a field that opens a list
| Summary     > |   a row that opens a further list or form
####......          progress, the filled part done
Undecided: ...      a decision not yet made, written where it applies
(1)                 a note the screen cannot show, listed beside it
```

## Controls

### Text field

```text
Empty               Display name
                    |______________________________|
                    Shown to people you invite

Filled, long        Display name
                    |Amara Okonkwo-Lindqvist de la |
                    |Fuente                        |
                    (1) Undecided: wrap the longest plausible name
                        to two lines, or cut it with a way to read
                        it all.

Invalid             Postal code
                    |12 45_________________________|
                    Postal codes have 5 digits. This one has 4.
                    (2) The value stays in the field, so the user
                        only fixes the missing digit.

Busy                Username
                    |river.otter_________________| checking...
                    (3) The user can keep typing. The result
                        replaces "checking..." when it arrives.

Unavailable         Delivery date
                    |-- choose an address first --|
                    (4) Says what unlocks it, rather than only
                        refusing.
```

### Choice

```text
Few options         Send a summary
                    (o) Daily   ( ) Weekly   ( ) Never

Many options        Country
                    |Select a country            v|
                    (1) Opens a list that can be searched.

Option groups       [x] Comments on my posts
                    [ ] Replies to my comments
                    [x] New followers
```

### Action button

```text
Ready               [[ Send invitation ]]

Submitting          [[ Sending... ]]
                    (1) The form stays visible and filled while it
                        sends.

Unavailable         [- Send invitation -]  Add at least one email address
                    (2) The reason sits beside the action, not in
                        a message that appears after a press.

Destructive         [ Delete project ]
                    ---> Delete "Spring catalog" and its 48 files?
                           [ Cancel ]   [[ Delete ]]
                    Cancel - - -> the project, unchanged
                    Delete ---> project list, without it
                    (3) Confirmation names what will be lost.
```

## Groups and lists

### A group of settings

```text
Account
| Email address        ana.r@example.org       > |
| Password             changed 3 months ago    > |

Notifications
| Summary              Daily                   > |
| Mentions             [x]                       |

| Delete account                               > |
(1) The irreversible item sits alone, at the end.
```

### A list in four lengths

```text
None                Shared with you
                    [one-line reason nothing is shared yet]

One                 Shared with you
                    | Budget review.pdf       Lena K.     2 days ago |

Many                Shared with you                     134 files
                    | Budget review.pdf       Lena K.     2 days ago |
                    | Q3 notes                Tomas B.    yesterday  |
                    | Site photos (41)        Lena K.     today      |
                    | ...                                            |
                    [ Show more ]
                    (1) The count tells the user how much is
                        still out of view.

Overlong item       | Minutes from the regional planning     Ana R. |
                    | committee meeting about the riverside  today  |
                    | footpath, second draft                        |
                    (2) Undecided: wrap, or cut with a way to
                        read the whole title.
```

### A list with selection

```text
3 selected          [ Move ]  [ Delete ]          [ Clear selection ]
                    [x] Budget review.pdf
                    [x] Q3 notes
                    [ ] Site photos (41)
                    [x] Minutes from the regional planning ...
                    (1) Actions for the selection replace the
                        usual header while anything is selected.
```

## Empty and busy states

### First use

```text
Projects
|                                                |
|   [one-line statement of what a project holds] |
|   [two-line reason to create the first one]    |
|                                                |
|            [[ Create a project ]]              |
|                                                |
[[ Create a project ]] ---> new project form
(1) The empty screen leads to the action that fills it.
```

### Nothing found

```text
Search  |invoice march______________|  [ Clear ]
Filters: Paid only  [ Remove ]

No invoices match "invoice march" among paid invoices.
[[ Search all invoices ]]
(1) The query and filter stay, so the user can see why
    nothing matched and loosen one thing.
[[ Search all invoices ]] ---> results without the filter
```

### Waiting for content

```text
Messages
| loading messages...                |
< Back   [ New message ]
(1) While waiting, the user can still go back or
    start a new message.
(2) Undecided: what appears if waiting runs long.
```

### Work in progress

```text
Uploading 3 of 7 photos
#############.................  about 1 minute left
| beach.jpg       done              |
| harbor.jpg      done              |
| sunset.jpg      uploading...      |
| ...4 more       waiting           |
[ Cancel remaining ]
[ Cancel remaining ] - - -> album with the 2 finished photos
(1) The user can leave this screen and progress continues.
(2) Undecided: where they learn that it finished.
```

### Submitting a form

```text
New address
Street   |14 Elm Row_______________|
City     |Port Ellery______________|
[[ Saving... ]]
(1) Fields stay visible and filled while saving.
---> Address list, with the new address shown first
- - -> the same form, every field kept, with the reason it failed
```

## Error states

### Invalid input

```text
Create account
Email     |ana.r@example.org________|
Password  |********_________________|
          Use at least 12 characters. This has 8.
[[ Create account ]]
(1) Lands on: the same form.
(2) Kept: everything typed, the password included.
(3) Then: fix the one field the message names.
```

### Lost connection

```text
Reply to Tomas B.
|Thanks, the second draft works for me. I    |
|added two comments on the footpath section. |

Not sent. You are offline.
[[ Try again ]]  [ Save as draft ]
(1) Lands on: the same reply, not an error page.
(2) Kept: the whole message.
(3) Then: send again when the connection returns,
    or keep it as a draft.
```

### Permission refused

```text
Budget review.pdf
| You can view this file but not edit it.        |
| Lena K. owns it.                               |
| [[ Ask Lena for edit access ]] [ Make a copy ] |
(1) Lands on: the file, readable.
(2) Kept: the user's place in the file.
(3) Then: ask the owner, or work on a copy.
```

### Partial failure

```text
Invitations
4 of 6 sent.
| kai@example.org     sent                         |
| mo@example.org      sent                         |
| priya@example.org   sent                         |
| jun@example.org     sent                         |
| ana.r@example       not sent: address incomplete |
| team-leads          not sent: not a person       |
[[ Fix and resend the 2 ]]
(1) Lands on: the result, item by item.
(2) Kept: the 4 that succeeded; nothing is sent twice.
(3) Then: correct only what failed.
```

### Turning away midway

```text
New address
Street   |14 Elm Row_______________|
City     |_________________________|
< Back
- - -> Address list
(1) Lands on: the place the user came from.
(2) Kept: the half-filled street, offered again on return.
(3) Then: come back and finish, or start over.
```
