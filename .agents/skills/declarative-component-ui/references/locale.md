# Localized routes

## Addresses

Prefer distinct language paths for sharing or indexing and reserve single-address negotiation for private apps where neither matters. Redirect bare paths when using prefixes to avoid duplicates. Check the locale against supported languages before use because callers control the path.

## Selection

Honor language quality weights and match supported choices with a default fallback. Never echo the requested tag. Prefer saving explicit selections and giving them priority over negotiation at route entry. Resolve outside cached rendering and pass the result in because preferences vary by request.

## Messages

Follow the existing translation library to avoid competing systems. Load dictionaries on the server and pass resolved strings down. Prefer loading only the selected dictionary and passing narrow subsets. Navigate to the other language URL instead of shipping all messages for switching.

## Document

Set language and direction in the root layout for assistive technology. Use valid BCP 47 tags for the document and differing runs. Resolve direction independently, update both defaults on changes and preserve content overrides. Use standard internationalization formatters with the active locale for dates, numbers and currency to match local conventions.

## Reuse and review

Prefer pregenerating supported locales. Pass locale as a key input for every translated output to avoid serving another language. Prefer locale tags for independent translation updates.

Missing locale keys and unchecked locale lookups or paths are Critical. Client dictionaries and fixed document language across locales are Major. Ignoring preference weights is Minor.
