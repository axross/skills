# Navigation before intent

## Speculative requests

Account for repeated side effects before allowing them on speculative requests. You may distinguish prefetch explicitly. Prefer disabling prefetch for targets with costly intermediaries because visible links can trigger work without a visit.

## Protection

Early redirects may inspect session presence and shape but cannot establish access. Recheck authentication and record authorization at every protected operation, even after a redirect guard. Review actual data access because changing paths can bypass the guard. Relying on that guard alone is Critical.
