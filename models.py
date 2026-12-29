class Lesson:
    def __init__(self, subject, room, start):
        self._subject = subject
        self._room = room
        self._start = start

    def __str__(self):
        return (
            f"Lesson(subject={self._subject}, "
            f"room={self._room}, start={self._start})"
        )