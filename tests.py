from models import Lesson
from config import LESSON_MIN


# Қалыпты жағдай: сабақ ұзақтығы 45 минут
lesson = Lesson("Математика", "101", "09:00")
assert lesson.duration() == LESSON_MIN


# Шеткі жағдай: кеш басталатын сабақ
late_lesson = Lesson("Физика", "202", "23:59")
assert late_lesson.duration() == LESSON_MIN

print("Екі тест те сәтті өтті!")